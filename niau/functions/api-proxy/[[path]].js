export async function onRequest(context) {
  // 1. 解析当前请求的 URL
  const url = new URL(context.request.url);

  // 2. 这里的逻辑对应你原本 toml 中的 splat
  // 把请求路径中的 '/api-proxy' 替换掉，拿到剩下的路径（比如 '/v3/images/generations'）
  const path = url.pathname.replace('/api-proxy', '');

  // 3. 拼接目标地址
  // 对应 toml 中的 to = "https://ark.cn-beijing.volces.com/api/:splat"
  const targetUrl = `https://ark.cn-beijing.volces.com/api${path}${url.search}`;

  // 4. 创建新请求（保留原始请求的方法POST/GET、Header、Body等）
  const newRequest = new Request(targetUrl, {
    method: context.request.method,
    headers: context.request.headers,
    body: context.request.body,
    redirect: 'follow'
  });

  // 5. 发起请求并直接返回结果
  return fetch(newRequest);
}