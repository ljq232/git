# 工业数据自然语言查询与澄清系统项目主页

本目录是可直接部署到 GitHub Pages 的静态项目主页。

## 本地预览

```powershell
cd C:\Users\ASUS\Desktop\毕设\project_homepage
python -m http.server 8000
```

浏览器访问 `http://localhost:8000/`。

## 发布到 GitHub Pages

1. 新建公开仓库，例如 `industrial-query-clarification-system`。
2. 将本目录中的全部文件提交到仓库的 `main` 分支。
3. 进入 `Settings → Pages`。
4. 选择 `Deploy from a branch`、`main` 和 `/ (root)`。
5. 保存后访问 `https://用户名.github.io/industrial-query-clarification-system/`。

## 内容边界

- 页面中的查询示例均为界面和数据结构示意。
- 在正式实验完成前，不填写虚构的性能指标。
- 不对真实设备数据、内部资料和账号信息进行公开。
- 页面结构参考 Nerfies academic project page 的展示方式，文本和实现为本项目独立编写。
