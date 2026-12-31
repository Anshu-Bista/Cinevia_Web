"use client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import TextButton from "@/components/ui/TextButton";
import { LoginDto } from "@/lib/dto/login.dto";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Eye, EyeOff, Mail } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginPage() {
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
  });

  const handleLogin = (data: LoginDto) => {
    alert("Login validation successful. Ready to send to backend!");
    console.log("Login form data:", data);
  };

  const router = useRouter();

  return (
    <div>
      <main
        className="registration-background min-h-screen w-full overflow-x-hidden lg:ml-4"
        style={{
          backgroundImage: "url('/images/bg.png')",
        }}
      >
        <div className="relative left-0 flex min-h-screen flex-col items-center xl:left-[-360px]">
          <div className="mx-auto flex flex-col items-center px-4 pb-8 pt-12 text-center xl:ml-155 xl:items-start xl:pt-[90px] xl:text-left">
            <Image
              src="/images/logo.png"
              alt="Cinevia"
              className="h-[100px] w-[200px] object-contain"
              width={200}
              height={100}
            />

            <h1 className="mt-2 text-lg font-bold text-white">
              Every story begins somewhere.
            </h1>

            <p className="mt-2 max-w-[500px] text-white">
              Create your account and let your next movie adventure begin.
            </p>
          </div>

          <div className="mx-auto flex w-[90%] max-w-[450px] flex-col gap-[14px] sm:w-[85%] md:w-[70%] xl:w-[30%]">
            {/* Email */}
            <Input
              registration={register("email")}
              labelText="Email"
              error={errors.email?.message}
              keyboardType="email"
              suffixIcon={<Mail size={20} />}
            />

            {/* Password */}
            <Input
              registration={register("password")}
              labelText="Password"
              error={errors.password?.message}
              isObscure={isPasswordHidden}
              suffixIcon={
                isPasswordHidden ? <EyeOff size={20} /> : <Eye size={20} />
              }
              onSuffixPressed={() => setIsPasswordHidden(!isPasswordHidden)}
            />

            <div className="flex justify-end">
              <TextButton
                text="Forgot Password?"
                onClick={() => router.push("/register")}
                fontSize={14}
              />
            </div>

            {/* Login Button */}
            <Button
              text="Login "
              onClick={handleSubmit(handleLogin)}
              width="100%"
              height={55}
            />

            {/* Signup Text Button */}
            <div className="mt-2 flex items-center justify-end gap-1">
              <p className="text-sm text-text-secondary">
                Don&apos;t have an account?
              </p>

              <TextButton
                text="Sign up"
                onClick={() => router.push("/register")}
                fontSize={14}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
