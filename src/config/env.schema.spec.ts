import { describe, expect, it } from 'vitest';
import { envSchema } from './env.schema.js';

describe('Environment variables', () => {
    it('should convert PORT to a number', () => {
        const result = envSchema.parse({
            PORT: '4000',
        })
        expect(result.PORT).toBe(4000);
    });

    it('should use the default PORT when PORT is missing', () => {
        const result = envSchema.parse({});
        expect(result.PORT).toBe(3000);
    })

    it.each(['abc', '0', '-1', '65536', '1.5'])('should reject invalid PORT values: %s', (port) => {
        expect(() => {
            envSchema.parse({ PORT: port });
        }).toThrow();
    })

    it.each(['1', '65535'])('should accept valid boundary PORT values: %s', (port) => {
        const result = envSchema.parse({ PORT: port });
        expect(result.PORT).toBe(Number(port));
    })
},
);