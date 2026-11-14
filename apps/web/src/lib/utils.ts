import { CommandId, MessageId, ProjectId, ThreadId } from "@t3tools/contracts";
import { type CxOptions, cx } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: CxOptions) {
  return twMerge(cx(inputs));
}

export function isMacPlatform(platform: string): boolean {
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function isWindowsPlatform(platform: string): boolean {
  return /^win(dows)?/i.test(platform);
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => {
    const num = Number(c);
    const randomValue =
      typeof crypto !== "undefined" && crypto.getRandomValues
        ? crypto.getRandomValues(new Uint8Array(1))[0] ?? Math.floor(Math.random() * 256)
        : Math.floor(Math.random() * 256);
    return (num ^ (randomValue & (15 >> (num / 4)))).toString(16);
  });
}

export const newCommandId = (): CommandId => CommandId.makeUnsafe(generateId());

export const newProjectId = (): ProjectId => ProjectId.makeUnsafe(generateId());

export const newThreadId = (): ThreadId => ThreadId.makeUnsafe(generateId());

export const newMessageId = (): MessageId => MessageId.makeUnsafe(generateId());
