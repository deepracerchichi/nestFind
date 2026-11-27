"use client"

import {useSearchParams} from "next/navigation";
import {useEffect, useState} from "react";
import Link from "next/link";
import {verifyEmail} from "@/lib/auth";
import {useAuth} from "@/context/AuthContext";

export default function VerifyEmailPage() {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const {refresh} = useAuth();
    const [status, setStatus] = useState<"loading" | "success" | "error">(
        token ? "loading" : "error"
    );
    const [message, setMessage] = useState(token ? "" : "Missing verification token.");

    useEffect(() => {
        if (!token) return;

        verifyEmail(token)
            .then(async (data) => {
                await refresh(); // resync AuthContext - this tab's session may have been seeded before verification happened
                setStatus("success");
                setMessage(data.message);
            })
            .catch((err) => {
                setStatus("error");
                setMessage(err.response?.data?.message || "Verification failed.");
            });

    }, [token, refresh]);

    return (
        <div className="flex w-full min-h-screen items-center justify-center px-5 py-10 sm:p-8">

            <div className="max-w-sm text-center">
                {status === "loading" && <p>Verifying your email...</p>}
                {status === "success" && (
                    <>
                        <h1 className="text-2xl font-bold mb-2">You&apos;re verified!</h1>
                        <p className="text-muted-foreground mb-4">{message}</p>
                        <Link href="/dashboard" className="text-primary hover:underline">
                            Go to Dashboard
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <h1 className="text-2xl font-bold mb-2"> Verification failed</h1>
                        <p className="text-muted-foreground">{message}</p>
                    </>
                )}
            </div>
        </div>
    )

}