type LogLevel = 'debug' | 'info' | 'warn' | 'error';

type LogPayload = {
  message: string;
  level: LogLevel;
  metadata?: Record<string, unknown>;
  timestamp: string;
  userId?: string;
  sessionId?: string;
  component?: string;
};

function getSessionId(): string {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('sessionId') || 'unknown';
  }
  return 'server';
}

function getUserId(): string {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('userId') || 'anonymous';
  }
  return 'server';
}

function format(payload: LogPayload): string {
  const base = `[${payload.timestamp}] ${payload.level.toUpperCase()} ${payload.component ? `[${payload.component}]` : ''} ${payload.message}`;

  if (payload.metadata) {
    return `${base} | ${JSON.stringify(payload.metadata)}`;
  }
  return base;
}

function sendToAnalytics(payload: LogPayload) {
  // Integrar com sistema de analytics existente
  if (typeof window !== 'undefined' && (window as any).posthog) {
    (window as any).posthog.capture('frontend_log', {
      level: payload.level,
      message: payload.message,
      metadata: payload.metadata,
      component: payload.component,
      userId: payload.userId,
      sessionId: payload.sessionId,
    });
  }
}

function log(level: LogLevel, message: string, metadata?: Record<string, unknown>, component?: string) {
  const payload: LogPayload = {
    message,
    level,
    metadata,
    timestamp: new Date().toISOString(),
    userId: getUserId(),
    sessionId: getSessionId(),
    component,
  };

  const formatted = format(payload);

  // Log no console baseado no nível
  switch (level) {
    case 'debug':
      if (process.env.NODE_ENV !== 'production') {
        console.debug(formatted);
      }
      break;
    case 'info':
      if (process.env.NODE_ENV !== 'production') {
        console.info(formatted);
      }
      break;
    case 'warn':
      console.warn(formatted);
      break;
    case 'error':
      console.error(formatted);
      break;
  }

  // Enviar para analytics (sempre, independente do ambiente)
  sendToAnalytics(payload);

  // Em produção, poderia enviar para serviço de logging remoto
  if (process.env.NODE_ENV === 'production' && level === 'error') {
    // TODO: Implementar envio para serviço de logging remoto
    // sendToRemoteLogging(payload);
  }
}

export const logger = {
  debug(message: string, metadata?: Record<string, unknown>, component?: string) {
    log('debug', message, metadata, component);
  },

  info(message: string, metadata?: Record<string, unknown>, component?: string) {
    log('info', message, metadata, component);
  },

  warn(message: string, metadata?: Record<string, unknown>, component?: string) {
    log('warn', message, metadata, component);
  },

  error(message: string, metadata?: Record<string, unknown>, component?: string) {
    log('error', message, metadata, component);
  },

  // Métodos específicos para componentes comuns
  auth: {
    loginAttempt: (email: string) => logger.info('Login attempt', { email }, 'Auth'),
    loginSuccess: (userId: string) => logger.info('Login successful', { userId }, 'Auth'),
    loginFailed: (email: string, reason: string) => logger.warn('Login failed', { email, reason }, 'Auth'),
    logout: (userId: string) => logger.info('User logout', { userId }, 'Auth'),
  },

  api: {
    request: (method: string, url: string) => logger.debug(`API ${method} ${url}`, {}, 'API'),
    success: (method: string, url: string, duration: number) => logger.debug(`API ${method} ${url} success`, { duration }, 'API'),
    error: (method: string, url: string, status: number, message: string) => logger.error(`API ${method} ${url} failed`, { status, message }, 'API'),
  },

  ui: {
    componentMount: (componentName: string) => logger.debug(`Component mounted: ${componentName}`, {}, 'UI'),
    componentUnmount: (componentName: string) => logger.debug(`Component unmounted: ${componentName}`, {}, 'UI'),
    userAction: (action: string, details?: Record<string, unknown>) => logger.info(`User action: ${action}`, details, 'UI'),
  },
};


