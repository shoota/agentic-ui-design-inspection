# agentic-ui-design-inspection

AI エージェント(Claude Code)に UI を作らせ、ルールの有無で結果がどう変わるかを比べる実験用リポジトリ。

構成: Vite / React / TypeScript / Tailwind CSS v4 / shadcn/ui / Storybook

## セットアップ

```bash
npm install
npm run storybook   # http://localhost:6006
```

Button、Input、Card、RadioGroup のサンプルが並びます。フォームに必要な Label も入れました。完成形のフォームは、Claude が真似すると比較にならないので、あえて置いていません。

## ルールの置き場所と比較

| 場所 | 用途 |
| --- | --- |
| `rules/ui.md` | 与えたいルールを書く(今は見出しだけ) |
| `src/experiments/with-rules/` | ルールありの生成物 |
| `src/experiments/without-rules/` | ルールなしの生成物 |

1. `rules/ui.md` にルールを書きます。
2. 次の2つをそれぞれ起動し、出力先以外は同じプロンプトを渡します。プロンプト例は[下](#プロンプト例)にあります。
   ```bash
   npm run claude:without-rules
   npm run claude:with-rules
   ```
3. プロンプト例どおりに story も作らせれば、Storybook の `Experiments` で見比べられます。

### プロンプト例

`<出力先>` は `without-rules` か `with-rules` に置き換えます。

```text
お問い合わせフォームを作ってください。
- src/components/ui のコンポーネントを使う
- src/experiments/<出力先>/ContactForm.tsx に実装する
- 同じディレクトリに ContactForm.stories.tsx を作り、title は "Experiments/ContactForm/<出力先>" にする
- story の書き方は src/stories を参考にする
```

## 条件の揃え方

- **個人設定の影響を外しています:** 普通に `claude` を起動すると、お使いの環境の `frontend-design` や `react-guide` といったスキルが「ルールなし」でも使えてしまいます。そのため、どちらも `--safe-mode` で起動します。
- **ルールは `rules/ui.md` に書いてください:** `--safe-mode` では `CLAUDE.md` や `.claude/` が読み込まれません。
- **互いの生成物は読めません:** 「ルールなし」では `rules/` も読めません。この制限と、ルールが片方にだけ渡ることは、実際に起動して確かめました。
- **モデルは両方で同じものを使います:** `npm run claude:with-rules -- --model opus` のように渡せます。
