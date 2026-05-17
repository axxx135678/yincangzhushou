console.log("【Floor Controller】========== 斜杠命令代理版已启动 ==========");

// 1. UI 面板（保持你喜欢的双区间输入）
const extensionHtml = `
<div class="extension-settings" id="my_floor_controller_panel">
    <div class="inline-drawer">
        <div class="inline-drawer-toggle inline-drawer-header">
            <b>楼层隐藏助手</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
        </div>
        <div class="inline-drawer-content">
            <div class="flex-container" style="justify-content: space-between; gap: 10px;">
                <div style="flex: 1;">
                    <label for="floor_start_input">起始楼层:</label>
                    <input id="floor_start_input" class="text_pole" type="number" min="0" value="0">
                </div>
                <div style="flex: 1;">
                    <label for="floor_end_input">结束楼层:</label>
                    <input id="floor_end_input" class="text_pole" type="number" min="0" value="0">
                </div>
            </div>
            <div class="flex-container" style="margin-top: 15px; gap: 10px;">
                <div id="btn_hide_floor" class="menu_button" style="flex: 1; white-space: nowrap; text-align: center;">隐藏区间</div>
                <div id="btn_show_floor" class="menu_button" style="flex: 1; white-space: nowrap; text-align: center;">显示区间</div>
            </div>
        </div>
    </div>
</div>
`;

// 2. 将面板安全注入网页
let injectTimer = setInterval(() => {
    const container = document.getElementById('extensions_settings');
    if (container) {
        clearInterval(injectTimer);
        if (!document.getElementById('my_floor_controller_panel')) {
            $(container).append(extensionHtml);
            
            // 绑定按钮事件
            $('#btn_hide_floor').on('click', () => executeSlashCommand(true));
            $('#btn_show_floor').on('click', () => executeSlashCommand(false));
        }
    }
}, 500);

// 3. 核心功能：模拟你在聊天框发送斜杠命令！
function executeSlashCommand(isHide) {
    const startNum = parseInt($('#floor_start_input').val(), 10);
    const endNum = parseInt($('#floor_end_input').val(), 10);

    if (isNaN(startNum) || isNaN(endNum) || startNum < 0 || endNum < 0) {
        return toastr.error("请输入有效的楼层数字！");
    }

    const minFloor = Math.min(startNum, endNum);
    const maxFloor = Math.max(startNum, endNum);

    // 构造原生的斜杠命令 (例如: /hide 0-3)
    const commandText = isHide ? `/hide ${minFloor}-${maxFloor}` : `/unhide ${minFloor}-${maxFloor}`;

    // 获取网页下方的真实输入框和发送按钮
    const textarea = document.getElementById('send_textarea');
    const sendBtn = document.getElementById('send_but');

    if (!textarea || !sendBtn) {
        return toastr.error("致命错误：找不到聊天输入框或发送按钮！");
    }

    // 备份：如果你正打字打到一半，把草稿存下来
    const originalText = textarea.value;

    // 像看不见的手一样，将命令填入输入框
    textarea.value = commandText;
    
    // 强制触发 input 事件，让酒馆的“命令解析器”知道输入框内容变了
    textarea.dispatchEvent(new Event('input', { bubbles: true }));

    // 模拟鼠标点击发送按钮
    sendBtn.click();

    // 延迟 200 毫秒，等待酒馆完全执行完这个命令
    setTimeout(() => {
        // 如果原来有草稿，帮你把草稿贴回去
        if (originalText && originalText.trim() !== '') {
            textarea.value = originalText;
            textarea.dispatchEvent(new Event('input', { bubbles: true }));
        }
        
        toastr.success(`已代为执行命令：${commandText}`);
    }, 200);
}