-- 仅保存会话摘要，令牌在服务端加密，过期后失效。
CREATE TABLE sessions (id TEXT PRIMARY KEY, secret TEXT NOT NULL, expires INTEGER NOT NULL);
-- 独立于公开仓库的私有草稿和回收站，版本号防止覆盖并发编辑。
CREATE TABLE library (id TEXT PRIMARY KEY, body TEXT NOT NULL, deleted INTEGER NOT NULL, revision TEXT NOT NULL);
-- 写操作串行化，锁超时后自动失效。
CREATE TABLE locks (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL);
