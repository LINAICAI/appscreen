// LLM Provider Configuration
// Centralized configuration for all AI translation providers and models

const llmProviders = {
    anthropic: {
        name: 'Anthropic (Claude)',
        keyPrefix: 'sk-ant-',
        storageKey: 'claudeApiKey',
        modelStorageKey: 'anthropicModel',
        models: [
            { id: 'claude-haiku-4-5-20251001', name: 'Claude Haiku 4.5 ($)' },
            { id: 'claude-sonnet-4-5-20250929', name: 'Claude Sonnet 4.5 ($$)' },
            { id: 'claude-opus-4-5-20251101', name: 'Claude Opus 4.5 ($$$)' }
        ],
        defaultModel: 'claude-sonnet-4-5-20250929'
    },
    openai: {
        name: 'OpenAI (GPT)',
        keyPrefix: 'sk-',
        storageKey: 'openaiApiKey',
        modelStorageKey: 'openaiModel',
        models: [
            { id: 'gpt-5.1-2025-11-13', name: 'GPT-5.1 ($$$)' },
            { id: 'gpt-5-mini-2025-08-07', name: 'GPT-5 Mini ($$)' },
            { id: 'gpt-5-nano-2025-08-07', name: 'GPT-5 Nano ($)' }
        ],
        defaultModel: 'gpt-5-mini-2025-08-07'
    },
    google: {
        name: 'Google (Gemini)',
        keyPrefix: 'AIza',
        storageKey: 'googleApiKey',
        modelStorageKey: 'googleModel',
        models: [
            { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash (Preview) ($$)' },
            { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro (Preview) ($$$)' },
            { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash-Lite ($)' },
            { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash ($$)' },
            { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro ($$$)' }
        ],
        defaultModel: 'gemini-2.5-flash'
    },
    // 国内主流大模型（走各自官方 HTTP API，均为 OpenAI Chat Completions 兼容协议）
    // 文档: https://platform.deepseek.com/api-docs
    deepseek: {
        name: 'DeepSeek 深度求索',
        keyPrefix: '',
        storageKey: 'deepseekApiKey',
        modelStorageKey: 'deepseekModel',
        models: [
            { id: 'deepseek-chat', name: 'DeepSeek-V3.2 通用对话 (128K 上下文)' },
            { id: 'deepseek-reasoner', name: 'DeepSeek-V3.2 推理模式 (链式思考)' }
        ],
        defaultModel: 'deepseek-chat'
    },
    // 文档: https://platform.moonshot.cn/docs
    moonshot: {
        name: '月之暗面 Kimi',
        keyPrefix: '',
        storageKey: 'moonshotApiKey',
        modelStorageKey: 'moonshotModel',
        models: [
            { id: 'kimi-k2.5', name: 'Kimi K2.5 旗舰 (256K 多模态)' },
            { id: 'kimi-k2-turbo-preview', name: 'Kimi K2 Turbo 高性价比 (60–100 TPS)' },
            { id: 'kimi-k2-0711-preview', name: 'Kimi K2 0711 预览' },
            { id: 'kimi-k2-thinking', name: 'Kimi K2 Thinking 深度推理' },
            { id: 'kimi-k2-thinking-turbo', name: 'Kimi K2 Thinking Turbo 推理加速' }
        ],
        defaultModel: 'kimi-k2-turbo-preview'
    },
    // 文档: https://help.aliyun.com/zh/model-studio/developer-reference/compatibility-of-openai-with-dashscope
    qwen: {
        name: '阿里云 通义千问 (DashScope)',
        keyPrefix: '',
        storageKey: 'qwenApiKey',
        modelStorageKey: 'qwenModel',
        models: [
            { id: 'qwen-max', name: 'Qwen-Max 旗舰 (GPT-4 级)' },
            { id: 'qwen-max-latest', name: 'Qwen-Max 最新版' },
            { id: 'qwen-plus', name: 'Qwen-Plus 均衡 (GPT-3.5 级)' },
            { id: 'qwen-plus-latest', name: 'Qwen-Plus 最新版' },
            { id: 'qwen-turbo', name: 'Qwen-Turbo 轻量高速' },
            { id: 'qwen-turbo-latest', name: 'Qwen-Turbo 最新版' },
            { id: 'qwen3.5-plus', name: 'Qwen3.5-Plus' },
            { id: 'qwen3-max', name: 'Qwen3-Max' },
            { id: 'qwen-flash', name: 'Qwen-Flash 极速' }
        ],
        defaultModel: 'qwen-plus'
    },
    // 文档: https://open.bigmodel.cn 或 https://docs.bigmodel.cn
    glm: {
        name: '智谱 AI GLM',
        keyPrefix: '',
        storageKey: 'glmApiKey',
        modelStorageKey: 'glmModel',
        models: [
            { id: 'glm-5', name: 'GLM-5 旗舰基座' },
            { id: 'glm-4.7', name: 'GLM-4.7 高智能 (200K 上下文)' },
            { id: 'glm-4.7-flashx', name: 'GLM-4.7-FlashX 轻量高速' },
            { id: 'glm-4-plus', name: 'GLM-4-Plus 高性能' },
            { id: 'glm-4-air', name: 'GLM-4-Air 高性价比' },
            { id: 'glm-4-airx', name: 'GLM-4-AirX 极速推理' },
            { id: 'glm-4-long', name: 'GLM-4-Long 超长上下文 (200K)' },
            { id: 'glm-4-flash', name: 'GLM-4-Flash 高速低价' },
            { id: 'glm-4-flashx', name: 'GLM-4-FlashX 高速版' },
            { id: 'glm-4', name: 'GLM-4 标准' }
        ],
        defaultModel: 'glm-4-plus'
    }
};

/**
 * Get the selected model for a provider
 * @param {string} provider - Provider key (anthropic, openai, google)
 * @returns {string} - Model ID
 */
function getSelectedModel(provider) {
    const config = llmProviders[provider];
    if (!config) return null;
    return localStorage.getItem(config.modelStorageKey) || config.defaultModel;
}

/**
 * Get the selected provider
 * @returns {string} - Provider key
 */
function getSelectedProvider() {
    return localStorage.getItem('aiProvider') || 'anthropic';
}

/**
 * Get API key for a provider
 * @param {string} provider - Provider key
 * @returns {string|null} - API key or null
 */
function getApiKey(provider) {
    const config = llmProviders[provider];
    if (!config) return null;
    return localStorage.getItem(config.storageKey);
}

/**
 * Validate API key format for a provider
 * @param {string} provider - Provider key
 * @param {string} key - API key to validate
 * @returns {boolean} - Whether key format is valid
 */
function validateApiKeyFormat(provider, key) {
    const config = llmProviders[provider];
    if (!config) return false;
    return key.startsWith(config.keyPrefix);
}

/**
 * Generate HTML options for model select dropdown
 * @param {string} provider - Provider key
 * @param {string} selectedModel - Currently selected model ID (optional)
 * @returns {string} - HTML string of option elements
 */
function generateModelOptions(provider, selectedModel = null) {
    const config = llmProviders[provider];
    if (!config) return '';

    const selected = selectedModel || getSelectedModel(provider);
    return config.models.map(model =>
        `<option value="${model.id}"${model.id === selected ? ' selected' : ''}>${model.name}</option>`
    ).join('\n');
}
