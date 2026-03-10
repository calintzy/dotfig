# dotfig

> 하나의 설정으로 모두 해결 — `dotfig.yml` 하나로 ESLint, Prettier, TypeScript, EditorConfig 자동 생성

[English](./README.md) | [中文](./README.zh.md) | [日本語](./README.ja.md)

## 왜 dotfig인가?

새 프로젝트를 시작할 때마다 5~10개의 설정 파일이 필요합니다: `eslint.config.js`, `.prettierrc`, `tsconfig.json`, `.editorconfig`, `.gitignore`... 이 파일들은 들여쓰기, 따옴표, 세미콜론 같은 설정을 공유하지만 각각 다른 형식을 사용합니다.

**dotfig**는 `dotfig.yml` 하나에 선호 설정을 정의하면 모든 설정 파일을 자동으로 생성합니다.

```
dotfig.yml  →  eslint.config.js
             →  .prettierrc
             →  tsconfig.json
             →  .editorconfig
             →  .gitignore
```

## 설치

```bash
npm install -g dotfig
```

## 빠른 시작

```bash
# 대화형 설정 — dotfig.yml 생성
dotfig init

# 모든 설정 파일 생성
dotfig sync
```

## dotfig.yml

```yaml
version: 1
preset: typescript          # typescript | react | node

rules:                      # 모든 도구에 공통 적용
  indent: 2                 # → prettier, editorconfig, eslint
  semicolons: false         # → prettier, eslint
  quotes: single            # → prettier, eslint
  line-width: 100           # → prettier, editorconfig, eslint

typescript:                 # tsconfig.json 전용
  strict: true
  target: ES2024
  jsx: react-jsx            # react 프리셋에서 자동 설정
  paths:
    "@/*": ["./src/*"]

lint:                       # ESLint 추가 규칙
  no-unused-vars: error
  no-console: warn

format:                     # Prettier 추가 옵션
  trailing-comma: all
  bracket-spacing: true

gitignore:                  # .gitignore 추가 패턴
  extra:
    - "*.local"
    - ".env"
```

## 핵심 원리

`rules` 섹션이 핵심입니다. 한 번 정의하면 모든 도구에 자동 매핑됩니다:

| dotfig.yml | Prettier | ESLint | EditorConfig |
|------------|----------|--------|--------------|
| `indent: 2` | `tabWidth: 2` | `indent` 규칙 | `indent_size = 2` |
| `semicolons: false` | `semi: false` | `semi` 규칙 | — |
| `quotes: single` | `singleQuote: true` | `quotes` 규칙 | — |
| `line-width: 100` | `printWidth: 100` | `max-len` 규칙 | `max_line_length = 100` |

## 생성되는 파일

| 입력 | 출력 |
|------|------|
| `rules` + `format` | `.prettierrc` |
| `rules` + `lint` | `eslint.config.js` (flat config) |
| `rules` + `typescript` | `tsconfig.json` |
| `rules` | `.editorconfig` |
| `preset` + `gitignore` | `.gitignore` |

## 프리셋

프리셋은 기본값을 제공합니다. `dotfig.yml`에 명시한 값이 항상 우선합니다.

| 프리셋 | 설명 |
|--------|------|
| `typescript` | Strict TypeScript + ESM + Prettier 기본 설정 |
| `react` | TypeScript + JSX + React ESLint 플러그인 |
| `node` | TypeScript + Node.js 타겟 |

## 명령어

### `dotfig init`

대화형 마법사로 `dotfig.yml`을 생성합니다:

- 프리셋 선택 (typescript / react / node)
- 들여쓰기 크기, 세미콜론, 따옴표 스타일, 줄 너비

### `dotfig sync`

`dotfig.yml`을 읽어 현재 디렉토리에 모든 설정 파일을 생성합니다.

```
$ dotfig sync
✓ 생성 .editorconfig
✓ 생성 .gitignore
✓ 생성 .prettierrc
✓ 생성 tsconfig.json
✓ 생성 eslint.config.js

✓ 5개 설정 파일이 생성되었습니다.
```

## 라이선스

MIT
