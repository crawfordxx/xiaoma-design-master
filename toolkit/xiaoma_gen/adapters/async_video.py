"""异步任务视频适配器（async-video 协议：异步任务提交 + 轮询）。

提交: POST <base>/v1/video/generations  {model, prompt, image?, metadata:{duration, ratio, generate_audio, watermark,
      reference_images?, reference_videos?}}
模式: 首帧（顶层 image）与参考（metadata.reference_*）互斥；给了参考视频或 ref_mode=reference 走参考模式。
素材: 公网 URL 或平台素材 ID（asset://…，含人脸的素材通常要先在平台过审拿 ID）。
轮询: GET  <base>/v1/video/generations/{task_id} → data.status: NOT_START/SUBMITTED/QUEUED/IN_PROGRESS → SUCCESS/FAILURE
注意: 失败时 data.data.content.video_url 里装的是错误文案——只能信状态，不能信 URL。
"""
from __future__ import annotations

import json
import time

from ..models import GenResult, ImageRequest, VideoRequest
from .base import Adapter, resolve_key

_SUBMIT_TIMEOUT = 60
_POLL_TOTAL = 600  # 视频生成几分钟属正常
_REMOTE = ("http://", "https://", "asset://")


class AsyncVideoAdapter(Adapter):
    def __init__(self, name: str, cfg: dict, transport=None, getter=None,
                 poll_interval: float = 10.0):
        super().__init__(name, cfg, transport=transport, getter=getter)
        self._api_key = resolve_key(cfg)
        self._poll_interval = poll_interval

    def _headers(self) -> dict:
        return {"Authorization": f"Bearer {self._api_key}"}

    @staticmethod
    def _parse(status: int, text: str) -> dict:
        try:
            j = json.loads(text)
        except Exception:
            return {"_raw": text, "_status": status}
        if isinstance(j, dict):
            j["_http"] = status
            return j
        return {"_raw": text, "_status": status}

    def generate_video(self, req: VideoRequest) -> GenResult:
        if req.ref_videos and req.ref_mode == "first-frame":
            return GenResult(ok=False, error="首帧模式不能带参考视频：去掉 --ref-video，或改用 --ref-mode reference")
        if req.ref_mode == "reference" and not (req.refs or req.ref_videos):
            return GenResult(ok=False, error="参考模式至少要给一张 --ref 参考图或一段 --ref-video 参考视频")
        body: dict = {"model": req.model, "prompt": req.prompt}
        # 素材只收公网 URL 或素材 ID（该网关 base64 会 asset_ref_invalid）
        for ref in [*req.refs, *req.ref_videos]:
            if not ref.startswith(_REMOTE):
                return GenResult(
                    ok=False,
                    error="该视频接口的参考素材只收公网 URL 或素材 ID（asset://…），本地文件请先上传取 URL")
        meta: dict = {"generate_audio": True, "watermark": False}
        if req.ref_videos or req.ref_mode == "reference":
            if req.refs:
                meta["reference_images"] = list(req.refs)
            if req.ref_videos:
                meta["reference_videos"] = list(req.ref_videos)
        elif req.refs:
            body["image"] = req.refs[0]  # 首帧图
        if req.duration:
            meta["duration"] = req.duration
        if req.ratio:
            meta["ratio"] = req.ratio
        body["metadata"] = meta

        base = self.cfg["base"].rstrip("/")
        try:
            status, text = self._post(base + "/v1/video/generations",
                                      self._headers(), body, _SUBMIT_TIMEOUT)
        except Exception as e:
            return GenResult(ok=False, error=f"提交失败: {type(e).__name__}: {e}")
        j = self._parse(status, text)
        # 兼容两种提交响应：OpenAI 风格（顶层 id/task_id）与网关信封（data.task_id）
        task_id = j.get("task_id") or j.get("id")
        if not task_id and isinstance(j.get("data"), dict):
            task_id = j["data"].get("task_id")
        if status != 200 or not task_id:
            msg = j.get("message") or j.get("_raw") or text[:200]
            return GenResult(ok=False, raw=text, error=f"提交失败 HTTP {status}: {msg}")

        # 轮询
        deadline = time.monotonic() + _POLL_TOTAL
        while time.monotonic() < deadline:
            try:
                s, t = self._get(f"{base}/v1/video/generations/{task_id}",
                                 self._headers(), 30)
            except Exception as e:
                return GenResult(ok=False, error=f"轮询失败: {type(e).__name__}: {e}")
            j = self._parse(s, t)
            data = j.get("data") or {}
            st = data.get("status", "")
            if st == "SUCCESS":
                inner = data.get("data") or {}
                content = inner.get("content") or {}
                url = content.get("video_url") or inner.get("video_url") or ""
                if url.startswith(("http://", "https://")):
                    return GenResult(ok=True, urls=[url], raw=t)
                return GenResult(ok=False, raw=t,
                                 error=f"任务成功但无视频 URL: {t[:300]}")
            if st in ("FAILURE", "UNKNOWN"):
                reason = data.get("fail_reason") or t[:300]
                return GenResult(ok=False, raw=t, error=f"任务失败: {reason}")
            time.sleep(self._poll_interval)
        return GenResult(ok=False, error=f"轮询超时（{_POLL_TOTAL}s），task_id={task_id}")

    def generate_image(self, req: ImageRequest) -> GenResult:
        return GenResult(ok=False, error="async-video 协议只支持视频；图像请配置 openai-images 协议的 provider")
