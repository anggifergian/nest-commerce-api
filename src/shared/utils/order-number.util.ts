export class OrderNumberUtil {
    constructor(private prefix = 'ORDER') {}

    generate(date = new Date()) {
        const dateStr = this.formatDate(date);
        const timeStr = this.formatTime(date);
        return `${this.prefix}-${dateStr}-${timeStr}`;
    }

    private formatDate(date: Date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return year + month + day;
    }

    private formatTime(date: Date) {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const ms = String(date.getMilliseconds()).padStart(3, '0');

        return hours + minutes + seconds + ms;
    }
}
