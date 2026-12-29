import { distanceM } from '@/utils/distance';

describe('distanceM', () => {
    test('returns zero for identical coordinates', () => {
        expect(distanceM(8.45, 124.63, 8.45, 124.63))
            .toBeCloseTo(0);
    });

    test('detects a location within 200 meters', () => {
        expect(distanceM(8.45, 124.63, 8.451, 124.63))
            .toBeLessThan(200);
    });

    test('detects a location beyond 200 meters', () => {
        expect(distanceM(8.45, 124.63, 8.46, 124.63))
            .toBeGreaterThan(200);
    });
});