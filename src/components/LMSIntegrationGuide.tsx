/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import {
  Link2,
  LayoutDashboard,
  GraduationCap,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCOPES = "https://www.googleapis.com/auth/classroom.courses.readonly";

export default function LMSIntegrationGuide() {
  const { isRtl } = useLanguage();
  const [token, setToken] = useState<string | null>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load the Google Identity Services script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleLogin = useCallback(() => {
    if (!window.google) {
      setError("Google Identity Services failed to load.");
      return;
    }

    if (!CLIENT_ID) {
      setError(
        "OAuth Client ID is not configured. Please ensure VITE_GOOGLE_CLIENT_ID is set in the environment.",
      );
      return;
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: (response: any) => {
        if (response.error !== undefined) {
          setError(`Google Auth Error: ${response.error}`);
          return;
        }
        setToken(response.access_token);
        fetchCourses(response.access_token);
      },
    });

    client.requestAccessToken();
  }, []);

  const fetchCourses = async (accessToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://classroom.googleapis.com/v1/courses?courseStates=ACTIVE",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      setCourses(data.courses || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch courses.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="lms-integration"
      className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-bento-card border border-bento-border rounded-xl mb-4 text-bento-accent">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isRtl
              ? "الفصول الدراسية المتاحة (Google Classroom)"
              : "My Google Classroom Courses"}
          </h2>
          <p className="mt-4 font-sans text-lg text-slate-400">
            {isRtl
              ? "تصفح المقررات الدراسية الخاصة بك مباشرة من حسابك في Google Classroom."
              : "Browse your active courses directly from your Google Classroom account."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-bento-card border border-bento-border rounded-2xl overflow-hidden p-6 sm:p-8 min-h-[400px] flex flex-col">
          {!token && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="h-20 w-20 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20">
                <LayoutDashboard className="h-10 w-10 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold text-white mb-2">
                  {isRtl
                    ? "الاتصال بـ Google Classroom"
                    : "Connect to Google Classroom"}
                </h3>
                <p className="text-slate-400 max-w-md mx-auto text-sm">
                  {isRtl
                    ? "قم بتسجيل الدخول بحساب Google الخاص بك لعرض الفصول والمقررات الدراسية النشطة."
                    : "Sign in with your Google account to view your active classes and coursework."}
                </p>
              </div>
              <button
                onClick={handleLogin}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <svg
                  className="w-5 h-5 bg-white rounded-full p-0.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                {isRtl ? "تسجيل الدخول باستخدام Google" : "Sign in with Google"}
              </button>
              {error && (
                <div className="mt-4 flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-lg text-sm border border-red-400/20">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <p>{error}</p>
                </div>
              )}
            </div>
          )}

          {loading && (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4 py-12">
              <RefreshCw className="h-8 w-8 text-bento-accent animate-spin" />
              <p className="text-slate-400 text-sm">
                {isRtl ? "جاري تحميل المقررات..." : "Loading courses..."}
              </p>
            </div>
          )}

          {token && !loading && (
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <h3 className="font-display font-semibold text-white text-lg">
                  {isRtl ? "المقررات الدراسية النشطة" : "Active Courses"}
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => fetchCourses(token)}
                    className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg border border-slate-800 hover:border-slate-600 transition-colors"
                    title={isRtl ? "تحديث" : "Refresh"}
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      setToken(null);
                      setCourses([]);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-300 underline underline-offset-4"
                  >
                    {isRtl ? "تسجيل الخروج" : "Sign out"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="mb-6 flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg text-sm border border-red-400/20">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {courses.length === 0 && !error ? (
                <div className="flex-1 flex items-center justify-center text-slate-500 py-12 border border-dashed border-slate-800 rounded-xl bg-slate-900/30">
                  <p>
                    {isRtl
                      ? "لا توجد مقررات دراسية نشطة."
                      : "No active courses found."}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.map((course: any) => (
                    <a
                      key={course.id}
                      href={course.alternateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-colors focus-ring"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-display font-semibold text-slate-200 group-hover:text-bento-accent transition-colors line-clamp-1">
                          {course.name}
                        </h4>
                        <Link2 className="h-4 w-4 text-slate-600 group-hover:text-bento-accent transition-colors shrink-0 ml-2" />
                      </div>
                      {course.section && (
                        <p className="text-xs text-slate-400 mb-2 font-mono">
                          {course.section}
                        </p>
                      )}
                      {course.descriptionHeading && (
                        <p className="text-sm text-slate-500 line-clamp-2 mt-2">
                          {course.descriptionHeading}
                        </p>
                      )}
                      <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                          {course.courseState}
                        </span>
                        <span className="text-slate-600 font-mono">
                          ID: {course.id}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
