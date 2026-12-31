"use client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import TextButton from "@/components/ui/TextButton";
import { RegisterDto } from "@/lib/dto/register.dto";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Eye, EyeOff, Mail, Phone, UserRound } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function RegistrationPage() {
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
  });

  const handleRegister = (data: RegisterDto) => {
    alert("Registration validation successful. Ready to send to backend!");
    console.log("Registration form data:", data);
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
              Welcome back to the movies.
            </h1>

            <p className="mt-2 max-w-[500px] text-white">
              Your next favorite story is just a ticket away
            </p>
          </div>

          <div className="mx-auto flex w-[90%] max-w-[450px] flex-col gap-[14px] sm:w-[85%] md:w-[70%] xl:w-[30%]">
            {/* Name */}
            <Input
              registration={register("name")}
              labelText="Name"
              error={errors.name?.message}
              suffixIcon={<UserRound size={20} />}
            />

            {/* Email */}
            <Input
              registration={register("email")}
              labelText="Email"
              error={errors.email?.message}
              keyboardType="email"
              suffixIcon={<Mail size={20} />}
            />

            {/* Mobile Number */}
            <Input
              registration={register("mobile")}
              labelText="Mobile Number"
              error={errors.mobile?.message}
              keyboardType="tel"
              suffixIcon={<Phone size={20} />}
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

            {/* Confirm Password */}
            <Input
              registration={register("confirmPassword")}
              labelText="Confirm Password"
              error={errors.confirmPassword?.message}
              isObscure={isConfirmPasswordHidden}
              suffixIcon={
                isConfirmPasswordHidden ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )
              }
              onSuffixPressed={() =>
                setIsConfirmPasswordHidden(!isConfirmPasswordHidden)
              }
            />

            {/* Register Button */}
            <Button
              text="Create Account"
              onClick={handleSubmit(handleRegister)}
              width="100%"
              height={55}
            />

            {/* Login Text Button */}
            <div className="mt-2 flex items-center justify-end gap-1">
              <p className="text-sm text-text-secondary">
                Already have an account?
              </p>

              <TextButton
                text="Log In"
                onClick={() => router.push("/login")}
                fontSize={14}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
