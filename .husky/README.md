## https://github.com/typicode/husky/blob/main/docs/zh/how-to.md

## 安装所有「需要的」依赖， 以下是基础配置，具体配置参考文件内部

```
pnpm add -D \
  husky \
  lint-staged \
  @commitlint/cli \
  @commitlint/config-conventional
```

## 初始化 Husky

```
pnpm exec husky init
```

- package.json 中加入："prepare": "husky install"

# 配置每一个 Hook

- .husky/pre-commit : lint + prettier（只检查改动文件）

  ```
    #!/usr/bin/env sh
    . "$(dirname -- "$0")/_/husky.sh"

    pnpm lint-staged
  ```

- .husky/commit-msg（commitlint）: 强制 commit 规范 touch .husky/commit-msg
  chmod +x .husky/commit-msg

  ```
    #!/usr/bin/env sh
    . "$(dirname -- "$0")/_/husky.sh"

    pnpm commitlint --edit "$1"
  ```

  - - commitlint.config.cjs
    ```
      module.exports = {
        extends: ['@commitlint/config-conventional'],
      }
    ```

- .husky/pre-push : lint（可扩展 test / build）touch .husky/pre-push chmod +x
  .husky/pre-push

  ```
    #!/usr/bin/env sh
    . "$(dirname -- "$0")/_/husky.sh"

    pnpm lint
  ```

- lint-staged 配置
  ```
  {
    "lint-staged": {
      "*.{ts,tsx}": [
        "eslint --cache --fix",
        "prettier --write"
      ],
      "*.{json,md}": ["prettier --write"]
    }
  }
  ```
