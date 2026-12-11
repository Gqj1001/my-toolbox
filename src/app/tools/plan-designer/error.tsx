"use client";

import { useEffect } from "react";

export default function PlanDesignerError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[plan-designer] 页面错误", error);
  }, [error]);
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-3 px-6 py-12">
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">辅导方案工具加载出错</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        页面没有正常打开。可以先点「重试」；如果还不行，刷新页面，或在浏览器控制台把
        <code className="mx-1 rounded bg-zinc-100 px-1 dark:bg-zinc-800">plan-designer-library-current</code>
        这条本地缓存清掉再试。
      </p>
      <p className="rounded-lg bg-zinc-100 px-3 py-2 text-xs text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
        {String(error?.message ?? "未知错误").slice(0, 300)}
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => reset()} className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900">重试</button>
        <button type="button" onClick={() => window.location.reload()} className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700">刷新页面</button>
      </div>
    </main>
  );
}
