"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { getInitials, getShortName, cn } from "@/lib/utils";
import { DEMO_USER, useStore } from "./StoreProvider";
import { SmoothImage } from "./SmoothImage";

type AuthMode = "login" | "register";

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/tai-khoan";

  const { user, login, logout, pushToast } = useStore();
  const [mode, setMode] = useState<AuthMode>(
    searchParams.get("mode") === "register" ? "register" : "login"
  );
  const [identifier, setIdentifier] = useState(DEMO_USER.email);
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  function resolveSafeNext() {
    if (nextPath.startsWith("/") && !nextPath.startsWith("//")) return nextPath;
    return "/tai-khoan";
  }

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    const id = identifier.trim();
    if (!id || !password.trim()) {
      pushToast("Vui lòng nhập đầy đủ thông tin đăng nhập", "error");
      return;
    }

    const derivedName =
      id.toLowerCase() === DEMO_USER.email.toLowerCase() || id === DEMO_USER.phone
        ? DEMO_USER.name
        : id
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (ch) => ch.toLocaleUpperCase("vi-VN"));

    login({
      name: derivedName || DEMO_USER.name,
      email: id.includes("@") ? id : DEMO_USER.email,
      phone: /^0\d{8,10}$/.test(id) ? id : DEMO_USER.phone,
      address: DEMO_USER.address,
      tier: "Gold Member",
    });
    router.push(resolveSafeNext());
  }

  function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !regPassword.trim()) {
      pushToast("Vui lòng nhập đầy đủ Họ tên, Email và Mật khẩu", "error");
      return;
    }
    login({
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || DEMO_USER.phone,
      address: DEMO_USER.address,
      tier: "Thành viên mới",
    });
    router.push(resolveSafeNext());
  }

  function handleDemoLogin() {
    login(DEMO_USER);
    router.push(resolveSafeNext());
  }

  if (user) {
    const initials = getInitials(user.name);
    const shortName = getShortName(user.name);
    return (
      <div className="max-w-xl mx-auto px-gutter-md lg:px-page-margin py-16">
        <div className="p-8 rounded-md bg-pure-white border border-light-outline-variant text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-electric-blue text-pure-white flex items-center justify-center font-headline text-headline-md tracking-tight">
            {initials}
          </div>
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Bạn đang đăng nhập
            </h1>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
              <strong className="text-light-on-surface">{user.name}</strong> ({shortName}) ·{" "}
              {user.email}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/tai-khoan"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
            >
              <span>Đi tới trang Tài khoản</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="px-5 py-2.5 rounded-DEFAULT border border-light-outline text-light-on-surface font-body text-label-lg hover:border-error hover:text-error transition-colors"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-8 sm:py-12">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 font-body text-label-md text-light-on-surface-variant flex items-center gap-2"
      >
        <Link href="/" className="hover:text-electric-blue">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="text-light-on-surface font-medium">
          {mode === "login" ? "Đăng nhập" : "Đăng ký tài khoản"}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden border border-light-outline-variant bg-pure-white shadow-sm">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 relative bg-deep-navy text-pure-white flex flex-col justify-between p-6 sm:p-8 min-h-[260px] lg:min-h-[540px]">
          <div className="absolute inset-0">
            <SmoothImage
              src="/images/hero_banner_main_showroom_background.webp"
              alt="Showroom PC Vũ An"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/80 to-deep-navy/60"
            />
          </div>

          <div className="relative z-10 flex items-center gap-2.5">
            <Image
              src="/icon.png"
              alt="PC Vũ An"
              width={36}
              height={36}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-md"
            />
            <span className="font-headline text-title-lg tracking-tight">PC VŨ AN</span>
          </div>

          <div className="relative z-10 flex flex-col gap-4 mt-8 lg:mt-0">
            <span className="w-fit border-l-2 border-tech-cyan pl-2.5 font-label text-label-sm uppercase tracking-wider text-tech-cyan">
              Tài khoản thành viên
            </span>
            <h1 className="font-headline text-[24px] sm:text-headline-md leading-snug">
              Quản lý đơn hàng &amp; cấu hình Build PC dễ dàng
            </h1>
            <ul className="hidden sm:flex flex-col gap-2 font-body text-body-md text-dark-on-surface-variant">
              {[
                "Lưu không giới hạn cấu hình PC yêu thích",
                "Theo dõi tiến độ lắp ráp & giao hàng 2H",
                "Tích điểm thành viên Gold & voucher độc quyền",
                "Tra cứu bảo hành điện tử theo Serial",
              ].map((b) => (
                <li key={b} className="inline-flex items-center gap-2 text-pure-white/90">
                  <CheckCircle2 className="w-4 h-4 text-tech-cyan shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-DEFAULT bg-light-surface border border-light-outline-variant mb-6">
            {(
              [
                { key: "login", label: "Đăng nhập" },
                { key: "register", label: "Đăng ký" },
              ] as const
            ).map((item) => {
              const active = mode === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setMode(item.key)}
                  className={cn(
                    "py-2.5 rounded-[6px] font-headline text-label-lg transition-colors",
                    active
                      ? "bg-pure-white text-electric-blue shadow-xs"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {mode === "login" ? (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                onSubmit={handleLoginSubmit}
                className="flex flex-col gap-4"
              >
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                  >
                    Email hoặc Số điện thoại
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="login-identifier"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="khang.nguyen@example.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                  >
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Nhập mật khẩu"
                      className="w-full pl-10 pr-10 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-label-sm font-body">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-light-on-surface-variant">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="accent-electric-blue rounded"
                    />
                    <span>Ghi nhớ đăng nhập</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      pushToast("Môi trường demo: nhập mật khẩu bất kỳ để đăng nhập", "info")
                    }
                    className="text-electric-blue hover:underline font-medium"
                  >
                    Quên mật khẩu?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
                >
                  ĐĂNG NHẬP
                </button>

                <div className="relative my-1 flex items-center">
                  <div className="flex-1 border-t border-light-outline-variant" />
                  <span className="px-3 font-label text-label-sm text-light-on-surface-variant">
                    Hoặc trải nghiệm nhanh
                  </span>
                  <div className="flex-1 border-t border-light-outline-variant" />
                </div>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-DEFAULT bg-light-surface border border-light-outline hover:border-electric-blue text-light-on-surface font-body text-label-lg transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-electric-blue text-pure-white font-headline text-[11px] flex items-center justify-center shrink-0">
                    {getInitials(DEMO_USER.name)}
                  </span>
                  <span>
                    Đăng nhập mẫu: <strong>{DEMO_USER.name}</strong>
                  </span>
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                onSubmit={handleRegisterSubmit}
                className="flex flex-col gap-4"
              >
                <div>
                  <label
                    htmlFor="reg-fullname"
                    className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                  >
                    Họ và tên *
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="reg-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="VD: Trần Quốc Bảo"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                    />
                  </div>
                  {fullName.trim() && (
                    <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant text-label-sm font-label">
                      <span className="w-6 h-6 rounded-full bg-electric-blue text-pure-white flex items-center justify-center text-[11px] font-bold">
                        {getInitials(fullName)}
                      </span>
                      <span className="text-light-on-surface-variant">
                        Hiển thị trên header:{" "}
                        <strong className="text-light-on-surface">
                          {getShortName(fullName)}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                    >
                      Email *
                    </label>
                    <div className="relative">
                      <Mail
                        className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                    >
                      Số điện thoại
                    </label>
                    <div className="relative">
                      <Phone
                        className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="090xxxxxxx"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block font-label text-label-sm text-light-on-surface-variant mb-1.5"
                  >
                    Mật khẩu *
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
                      className="w-full pl-10 pr-10 py-2.5 rounded-DEFAULT border border-light-outline font-body text-body-md text-light-on-surface focus:border-electric-blue focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-DEFAULT bg-electric-blue text-pure-white font-headline text-label-lg hover:bg-dark-primary-container transition-colors"
                >
                  TẠO TÀI KHOẢN &amp; ĐĂNG NHẬP
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-5 inline-flex items-center justify-center gap-1.5 font-label text-[11px] text-light-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
            <span>Chế độ demo: phiên đăng nhập được lưu cục bộ trên trình duyệt của bạn.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
