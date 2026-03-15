export function handleTime(elapsedTime: Date | string) {
    // Parse elapsedTime if it's a string, otherwise assume it's already a Date object
    const elapsedDateTime = typeof elapsedTime === 'string' ? new Date(elapsedTime) : elapsedTime;
    const currentDateTime = new Date();

    const elapsedMilliseconds = currentDateTime.getTime() - elapsedDateTime.getTime();

    const seconds = Math.floor((elapsedMilliseconds / 1000) % 60);
    const minutes = Math.floor((elapsedMilliseconds / (1000 * 60)) % 60);
    const hours = Math.floor((elapsedMilliseconds / (1000 * 60 * 60)) % 24);
    const days = Math.floor(elapsedMilliseconds / (1000 * 60 * 60 * 24));
    const months = Math.floor(elapsedMilliseconds / (1000 * 60 * 60 * 24 * 30));
    const years = Math.floor(elapsedMilliseconds / (1000 * 60 * 60 * 24 * 365));

    if (years > 0) return `${years} ${years === 1 ? 'year' : 'years'}`;
    if (months > 0) return `${months} ${months === 1 ? 'month' : 'months'}`;
    if (days > 0) return `${days} ${days === 1 ? 'day' : 'days'}`;
    if (hours > 0) return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    if (minutes > 0) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
    if (seconds > 0) return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;

    return 'less than a second';
}
