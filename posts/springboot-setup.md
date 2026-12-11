---
date: 2026-12-10
tags:
  - Java
  - Spring Boot
---

# Spring Boot 项目环境搭建踩坑记

记录环境配置中常见的问题，方便以后快速定位。

## JDK 版本问题

运行 Maven 项目前，先确认 `JAVA_HOME` 指向的版本与项目要求一致。版本不匹配会出现编译错误。

## 数据库连接

MySQL 8 连接需要额外参数，否则会报公钥检索错误：

```text
allowPublicKeyRetrieval=true
```

完整连接串示例：

```text
jdbc:mysql://localhost:3306/your_db?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false
```

## 小结

环境问题看似琐碎，但记录一次就能少踩一次。这篇作为示例文章，你可以替换成自己的真实经验。
