// ====================== 这里替换成你自己的3个核心参数！一个字符都不能错！======================
const API_KEY = "ark-25302dd4-f3f4-4fd4-afc4-1e60f2f68eaa-1b9cb"; // 你的API Key
const AGENT_BOT_ID = "bot-20260501190520-wn25c"; // 智能体左上角的bot-开头ID
const AGENT_EP_ID = "ep-20260501184020-ptxtk"; // 智能体绑定的ep-开头接入点ID
// ==============================================================================================

// 智能体专属API地址，【如果你的接入点是上海地域，把cn-beijing改成cn-shanghai】
const AGENT_API_URL = "https://ark.cn-beijing.volces.com/api/v3/agent/chat/completions";

// Vercel兼容的Node.js写法，解决环境兼容问题
module.exports = async (req, res) => {
    // 只允许POST请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: '只支持POST请求' });
    }

    try {
        const { messages } = req.body;
        console.log("收到前端请求，messages：", messages);

        // 调用火山方舟智能体专属接口
        const response = await fetch(AGENT_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                agent_id: AGENT_BOT_ID,
                model: AGENT_EP_ID,
                messages: messages,
                stream: false,
                temperature: 0.7
            })
        });

        console.log("火山方舟响应状态码：", response.status);
        const data = await response.json();
        console.log("火山方舟返回数据：", data);

        // 接口调用失败，直接返回错误信息
        if (!response.ok) {
            return res.status(response.status).json({ error: '智能体接口调用失败', detail: data });
        }

        // 正常返回结果
        res.status(200).json(data);
    } catch (err) {
        console.error("后端执行报错：", err);
        res.status(500).json({ error: '后端服务执行失败', detail: err.message });
    }
};