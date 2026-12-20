import { Suspense } from 'react';
import type { Metadata } from 'next';
import AuthForm from '@/components/AuthForm';
export const metadata: Metadata = { title: 'Get started' };
export default function Page() { return <Suspense><AuthForm mode="signup" /></Suspense>; }
