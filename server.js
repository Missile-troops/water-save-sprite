// ====================== 这里替换成你自己的3个核心参数！======================
const API_KEY = "ark-25302dd4-f3f4-4fd4-afc4-1e60f2f68eaa-1b9cb"; // 你的API Key
const AGENT_BOT_ID = "bot-20260501190520-wn25c"; // 你的智能体Bot ID
const AGENT_EP_ID = "ep-20260501184020-ptxtk"; // 你的智能体接入点EP ID
// ===========================================================================

// 火山方舟智能体专属API地址，固定无需修改
const AGENT_API_URL = "https://ark.cn-beijing.volces.com/api/v3/agent/chat/completions";

export default async function handler(req, res) {
    // 只允许POST请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: '只支持POST请求' });
    }

    try {
        const { messages } = req.body;
        // 后端调用智能体专属接口，无跨域限制
        const response = await fetch(AGENT_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                agent_id: AGENT_BOT_ID, // 智能体专属接口必填参数
                model: AGENT_EP_ID,
                messages: messages,
                stream: false,
                temperature: 0.7
            })
        });

        const data = await response.json();
        // 把智能体的返回结果透传给前端
        res.status(200).json(data);
    } catch (err) {
        console.error('智能体接口调用失败：', err);
        res.status(500).json({ error: '请求节水精灵失败，请稍后再试' });
    }
}