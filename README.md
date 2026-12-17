# agentic-ui-design-inspection

AI エージェント(Claude Code)に UI を作らせ、ルールの有無で結果がどう変わるかを比べる実験用リポジトリ。

構成: Vite / React / TypeScript / Tailwind CSS v4 / shadcn/ui / Storybook

## セットアップ

```bash
npm install
npm run storybook   # http://localhost:6006
```

## ディレクトリ

| パス | 内容 |
| --- | --- |
| `rules/ui.md` | Claude に与える UI ルール |
| `src/experiments/with-rules/` | ルールありの生成物 |
| `src/experiments/without-rules/` | ルールなしの生成物 |
| `src/components/ui/` | shadcn/ui のコンポーネント(Button / Input / Label / Card / RadioGroup) |
| `src/stories/` | 上記コンポーネントのサンプル |

## 実験のやり方

1. `rules/ui.md` にルールを書く
2. それぞれの条件で Claude を起動し、出力先以外は同じプロンプトを渡す

   ```bash
   npm run claude:without-rules
   npm run claude:with-rules
   ```

   プロンプト例(`<出力先>` は `without-rules` か `with-rules`):

   ```text
   お問い合わせフォームを作ってください。
   - src/components/ui のコンポーネントを使う
   - src/experiments/<出力先>/ContactForm.tsx に実装する
   - 同じディレクトリに ContactForm.stories.tsx を作り、title は "Experiments/ContactForm/<出力先>" にする
   - story の書き方は src/stories を参考にする
   ```

3. Storybook の `Experiments` で見比べる

### 条件の揃え方

- どちらも `--safe-mode` で起動する。`CLAUDE.md`、スキル、plugin、hook、MCP が無効になり、個人の設定が結果に混ざらない
- ルールありだけ、`rules/ui.md` を `--append-system-prompt-file` で読み込む
- お互いの生成物は読み取りを禁止している。ルールなしでは `rules/` も読めない
- ルールを `CLAUDE.md` や `.claude/` に置いても `--safe-mode` では読み込まれないので、`rules/ui.md` に書く
- モデルは両方で同じものを使う。`npm run claude:with-rules -- --model opus` のように渡せる
