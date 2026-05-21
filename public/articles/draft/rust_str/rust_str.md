# RustのString型メモ

Rustには所有権を持つ`String`と、文字列スライス`&str`が存在する。
`String`は可変でヒープ上に確保され、`&str`は不変でスタック上またはバイナリに格納される。
必要に応じて`String::from`や`to_string()`で変換して使う。

