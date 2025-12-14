const required = ['NEXTAUTH_URL', 'NEXTAUTH_SECRET', 'BACKEND_URL'] as const;

const defaults: Partial<Record<(typeof required)[number], string>> = {
  NEXTAUTH_URL: 'http://localhost:3000',
  BACKEND_URL: 'http://localhost:3001',
  NEXTAUTH_SECRET: 'discordia-dev-secret'
};

declare global {
  // eslint-disable-next-line no-var
  var __DISCORDIA_ENV_VALIDATED__: boolean | undefined;
}

function getEnv(name: string) {
  const value = process.env[name] ?? defaults[name as keyof typeof defaults];

  if (typeof value === 'undefined' || value === '') {
    throw new Error(`Variável de ambiente ${name} não definida.`);
  }

  return value;
}

export const env = new Proxy(
  {},
  {
    get: (_, property: string) => {
      if (!global.__DISCORDIA_ENV_VALIDATED__) {
        for (const key of required) {
          getEnv(key);
        }
        global.__DISCORDIA_ENV_VALIDATED__ = true;
      }

      return getEnv(property.toUpperCase());
    }
  }
) as Record<(typeof required)[number] | string, string>;

export const backendUrl = () => env.BACKEND_URL;


