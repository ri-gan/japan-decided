"""Merge the Adaption PEFT LoRA adapter into Qwen3-4B-Base so mlx_lm can serve it.
W' = W + (lora_alpha / r) * B @ A   for every target module.
Usage: .venv-mlx/bin/python scripts/merge_lora.py <adapter_dir> <out_dir>
"""
import json, shutil, sys, glob, os
import mlx.core as mx
from huggingface_hub import snapshot_download

adapter_dir, out_dir = sys.argv[1], sys.argv[2]
cfg = json.load(open(f"{adapter_dir}/adapter_config.json"))
scale = cfg["lora_alpha"] / cfg["r"]
base_dir = snapshot_download(cfg["base_model_name_or_path"], allow_patterns=["*.json", "*.safetensors", "*.txt", "tokenizer*"])

lora = mx.load(f"{adapter_dir}/adapter_model.safetensors")
pairs = {}
for k, v in lora.items():
    # base_model.model.model.layers.0.mlp.down_proj.lora_A.weight -> model.layers.0.mlp.down_proj.weight
    name = k.removeprefix("base_model.model.")
    for ab in ("lora_A", "lora_B"):
        if f".{ab}." in name:
            pairs.setdefault(name.replace(f".{ab}.weight", ".weight"), {})[ab] = v

os.makedirs(out_dir, exist_ok=True)
merged = 0
for shard in sorted(glob.glob(f"{base_dir}/model-*.safetensors")):
    w = mx.load(shard)
    for key in list(w):
        if key in pairs:
            A, B = pairs[key]["lora_A"].astype(mx.float32), pairs[key]["lora_B"].astype(mx.float32)
            w[key] = (w[key].astype(mx.float32) + scale * (B @ A)).astype(w[key].dtype)
            merged += 1
    mx.save_safetensors(f"{out_dir}/{os.path.basename(shard)}", w, metadata={"format": "pt"})
    mx.eval(w)
    del w
assert merged == len(pairs), (merged, len(pairs))

shutil.copy(f"{base_dir}/model.safetensors.index.json", out_dir)
shutil.copy(f"{base_dir}/config.json", out_dir)
for f in ["tokenizer.json", "tokenizer_config.json", "special_tokens_map.json", "chat_template.jinja"]:
    shutil.copy(f"{adapter_dir}/{f}", out_dir)
for f in ["generation_config.json", "vocab.json", "merges.txt"]:
    if os.path.exists(f"{base_dir}/{f}"):
        shutil.copy(f"{base_dir}/{f}", out_dir)
print(f"merged {merged} matrices (scale {scale}) -> {out_dir}")
