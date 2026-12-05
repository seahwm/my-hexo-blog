/**
 * AI 内容免责声明标签插件 (AI Content Disclaimer Tag Plugin)
 * 用于「我来帮你问AI」专栏，提示读者内容由 AI 生成且未经事实核查 (Fact-check)
 * 用法: 在 Markdown 文章中插入 {% ai_disclaimer %} 或 {% ai_warning %}
 */
const aiDisclaimerHtml = `
<div style="background-color: #fffbeb; border: 1px solid #fbd38d; padding: 18px; margin: 25px 0; border-radius: 8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <!-- 用 div 代替 h4，通过样式模拟标题效果，完美避开目录自动抓取 (TOC) -->
    <div style="margin: 0 0 10px 0; color: #b7791f; font-size: 16px; font-weight: bold; display: flex; align-items: center;">
        <span style="margin-right: 6px;">🤖</span> AI 生成内容提示（未经事实核查）
    </div>
    <div style="font-size: 14px; color: #2d3748; line-height: 1.6;">
        <p style="margin: 0 0 8px 0;">
            本文属于「我来帮你问AI」专栏，内容主要记录作者与 AI 的日常对话或 Vibe Coding 折腾过程，<strong>全部由 AI 生成且未经人工事实核查 (Fact-check)</strong>。
        </p>
        <p style="margin: 0;">
            由于 AI 可能出现“幻觉”、信息过时或推理偏差，本文<strong>不保证内容的准确性与严谨性</strong>。仅作灵感启发与趣味参考，涉及关键知识或决策时请务必自行核实。
        </p>
    </div>
</div>
`.trim();

hexo.extend.tag.register('ai_disclaimer', function() {
  return aiDisclaimerHtml;
}, { ends: false });

// 别名注册，方便简写
hexo.extend.tag.register('ai_warning', function() {
  return aiDisclaimerHtml;
}, { ends: false });
