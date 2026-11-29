# 规则 ID 对账

对照官方 `rules/official` 与本仓库 `rules`。生成命令：`node scripts/diff-rule-ids.mjs`

- 官方 ID：130
- 本仓库 ID：103
- 仅官方有：36
- 仅本仓库有：9

仅官方有的 ID 多数是内容判断（一文一事、依据是否充分等）。官方检查器在读不到字段时会跳过，本仓库也不把它们做成正则。

## 仅官方有

- CHK-A002
- CHK-A003
- CHK-BL001
- CHK-BL002
- CHK-BT001
- CHK-BT002
- CHK-CG001
- CHK-CM002
- CHK-CM003
- CHK-D002
- CHK-D003
- CHK-I001
- CHK-I002
- CHK-L003
- CHK-M001
- CHK-M002
- CHK-MN001
- CHK-MN002
- CHK-NP002
- CHK-NP003
- CHK-O001
- CHK-O002
- CHK-R002
- CHK-REG001
- CHK-REG002
- CHK-RP001
- CHK-RPT002
- CHK-RS001
- CHK-RS002
- CHK-SUM001
- CHK-SUM002
- CHK-TP002
- CHK-TP003
- CHK-TP004
- CHK-WP001
- CHK-WP002

## 仅本仓库有

- CHK-C041
- CHK-C042
- FIX-C014
- FIX-C026
- FIX-C027
- FIX-C028
- FIX-C040
- FIX-C041
- FIX-C042
