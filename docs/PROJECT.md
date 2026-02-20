# Fyllo（フィロ）

> 足りないを、満たす。

ウェアラブル×食事AI×パーソナライズサプリ提案アプリ

---

## 概要

| 項目 | 内容 |
|------|------|
| サービス名 | Fyllo（フィロ） |
| ターゲット | 健康意識の高い30-50代ビジネスパーソン |
| コンセプト | 「今日何を飲むべきか」をAIが毎日提案 |
| プラットフォーム | iOS / Android (React Native) |

---

## 主要機能

### MVP（Phase 1）
- [ ] Apple HealthKit連携
- [ ] 食事写真AI分析（GPT-4o Vision）
- [ ] 栄養不足分析
- [ ] パーソナライズサプリ提案
- [ ] アフィリエイト購入リンク

### Phase 2
- [ ] Google Fit連携（Android）
- [ ] 栄養トレンドグラフ
- [ ] プッシュ通知
- [ ] 提案根拠の詳細表示

### Phase 3
- [ ] サプリ服用記録
- [ ] サブスクリプション
- [ ] SNSシェア機能

---

## 技術スタック

| レイヤー | 技術 |
|----------|------|
| モバイル | React Native (Expo) |
| バックエンド | Supabase (PostgreSQL + Edge Functions) |
| 食事認識 | GPT-4o Vision |
| サプリ推論 | Claude Sonnet |
| ベクトル検索 | pgvector |
| アフィリエイト | Amazon PA-API |

---

## 収益モデル

| 収益源 | 詳細 |
|--------|------|
| アフィリエイト | サプリ購入の5-10%（Phase 1） |
| サブスク | 月額980円プレミアム（Phase 3） |

---

## 競合優位性

1. **唯一の統合型**: 食事記録 + ウェアラブル + サプリ提案を統合
2. **リアルタイム**: 毎日のデータから動的に提案
3. **AI活用**: GPT-4o + Claude のハイブリッド

---

## 空白地帯

| 競合 | 弱点 | Fylloの強み |
|------|------|------------|
| VITANOTE | 食事記録なし | 毎日の食事データ活用 |
| FUJIMI | ウェアラブル連携なし | HealthKit連携 |
| あすけん | サプリ提案なし | 最適サプリを提案 |

---

## マイルストーン

| 期間 | 目標 |
|------|------|
| Week 1-6 | MVP完成（iOS） |
| Month 3 | TestFlight 100人 |
| Month 4 | Android対応 |
| Month 6 | 有料化、1000 MAU |
| Month 12 | 5000 MAU、MRR 50万円 |

---

## リンク

- ドメイン候補: fyllo.app / getfyllo.com / fyllo.health
- GitHub: (TBD)
- Apple Developer: (TBD)
