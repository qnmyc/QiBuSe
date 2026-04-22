export async function suggestTagsForTask(taskTitle: string): Promise<string[]> {
    // 目前为 Mock：基于关键词返回预设标签 ID
    // 未来可替换为真实 AI API
    if (taskTitle.includes('报告')) return ['1', '3'];
    if (taskTitle.includes('会议')) return ['2'];
    return [];
}
