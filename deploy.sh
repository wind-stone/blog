#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

# 生成静态文件
pnpm run deploy

# 进入生成的文件夹
cd docs/.vuepress/dist

# 添加 CNAME 文件
cp ../../CNAME CNAME

# 如果是发布到自定义域名
# echo 'www.example.com' > CNAME

git init
git add -A
git commit -m 'deploy'

# 告诉 Git 允许传输 1G 的数据包
git config http.postBuffer 1073741824
# 将构建产物的当前提交发布到远程 master，不依赖 git init 的默认分支名
git push -f https://github.com/wind-stone/wind-stone.github.io.git HEAD:master

# 如果发布到 https://<USERNAME>.github.io/<REPO>
# git push -f git@github.com:wind-stone/blog.git HEAD:gh-pages

cd -
