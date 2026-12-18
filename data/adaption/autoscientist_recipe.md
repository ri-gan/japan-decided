# AutoScientist の設定（2026-12-18 本番の学習）

AutoScientist が出した開始値。学習中にこの値から探索し、Win Rate が最も高い設定を残す（画面の説明）。

| 項目 | 値 |
|---|---|
| データ | train_full.csv（1,956件）を Adaptive Data に通したもの |
| 学習に使う列 | Original prompt / Original completion（Enhanced は使わない） |
| サイズ | Tiny AutoScientist（10B 未満） |
| 追加データ（同じ分野・ほかの分野） | 0 行 |
| Algorithm | LoRA |
| Epochs | 4 |
| Rank of LoRA | 64 |
| Model Name | Qwen3 4B Base |
| Alpha | 128 |
| Target Layers | q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj |
| Optimizer（スケジュール） | cosine |
| Warmup Ratio | 0.05 |
| Gradient clipping | 1 |

## 確認画面の JSON（全文、コピーボタンで取得）
```json
{
  "model": "Qwen/Qwen3-4B-Base",
  "hyperparams": {
    "base_model_size": "4B",
    "n_epochs": 4,
    "batch_size": "max",
    "learning_rate": 0.00005,
    "lora": true,
    "lora_r": 64,
    "lora_alpha": 128,
    "lora_dropout": 0,
    "lora_trainable_modules": "q_proj,k_proj,v_proj,o_proj,gate_proj,up_proj,down_proj",
    "lr_scheduler_type": "cosine",
    "min_lr_ratio": 0.1,
    "scheduler_num_cycles": 0.5,
    "warmup_ratio": 0.05,
    "max_grad_norm": 1,
    "weight_decay": 0.01,
    "n_evals": 5,
    "training_method": "sft",
    "train_on_inputs": false
  }
}
```

## 学習後に AutoScientist が残した設定（AutoScientist SFT Config、2026-12-18）
開始値から探索して、Win Rate が最も高かった設定。

| 項目 | 開始値 | 最終 |
|---|---|---|
| lora_r | 64 | **32** |
| lora_alpha | 128 | **64** |
| lora_dropout | 0 | **0.05** |
| learning_rate | 0.00005 | **0.00015** |
| warmup_ratio | 0.05 | **0.1** |
| n_epochs | 4 | 4 |

- trained_model_name: adaption_japan_travel_assist（画面上の名前: adaption_qwen3_4b_base_japan_travel_assist_85c59767）
- finetune_job_id: 2607526b-23ee-411a-84a6-5e693e715b25
- training_experiment_id: 85c59767-b9a8-4a57-a6c0-c18ecbd326dd
- training_type: lora（重みは LoRA の差分の可能性が高い。土台は Qwen/Qwen3-4B-Base）
- data_format: chat（チャットの形で学習。推論も chat/completions で、システムプロンプトなしが学習時と同じ形）
