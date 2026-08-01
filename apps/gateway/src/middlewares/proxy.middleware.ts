import proxy from 'express-http-proxy';
import { RequestHandler } from 'express';
import { config } from '../configs/app.config';

export const authServiceProxy: RequestHandler = proxy(config.services.auth, {
  proxyReqPathResolver: (req) => {
    return `/api/auth${req.url}`;
  },
});

export const urlServiceProxy: RequestHandler = proxy(config.services.url, {
  proxyReqPathResolver: (req) => {
    return `/api/url${req.url}`;
  },
});

export const analyticsServiceProxy: RequestHandler = proxy(config.services.analytics, {
  proxyReqPathResolver: (req) => {
    return `/api/analytics${req.url}`;
  },
});
