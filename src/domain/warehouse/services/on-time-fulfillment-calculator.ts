export class OnTimeFulfillmentCalculator {
    calculate(events: any[]) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        const onTimeEvents = events.filter((e: any) => e.metadata.isOnTime);
        return onTimeEvents.length / events.length;
    }
}
