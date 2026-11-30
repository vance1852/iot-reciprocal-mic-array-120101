# 声学阵列的互易校验与漂移分离

fixtures/program.txt 保存现场规程或设备约定。fixtures/records.json 保存与之对应的合成设备记录。

## 交换约定

发送与接收的 local 以节点自己的 us 计数，范围由 rates 给出。slot 是现场低精度时隙，可能与上一时隙的回声相交。mark 是现场定位次序。peakQ 只是相关质量，不能单独判直达。paths 在同 mark 的同一互易实验窗内可双向约束。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存现场规程和记录原件的 SHA-256。
