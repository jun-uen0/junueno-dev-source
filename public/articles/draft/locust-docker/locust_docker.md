# Locustを使った負荷テスト

### 環境 / 前提
ECS Fargate を使用する例ですが、ローカル環境でも実行可能です。
Docker Compose でクラスタを構成します。

### バージョン
OS: MacOS (intel chip)
Node version: v16.13.0
Docker version: 20.10.12

### 参考情報
[docker compose ECS integrationでlocustクラスタをさくっと起動する](https://dev.classmethod.jp/articles/provision-locust-cluster-with-docker-compose-ecs-integration/)

### Locustについて
JMeter など他ツールもありますが、シンプルさから Locust を採用しました。

### 手順
1. Compose ファイルを作成し、Locust のサービスを定義
2. `docker compose up` を実行してクラスタを起動
3. ブラウザで Locust の Web UI にアクセスしシナリオを実行

