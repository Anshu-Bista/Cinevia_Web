"use client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import TextButton from "@/components/ui/TextButton";
import { RegisterDto } from "@/lib/dto/register.dto";
import { validate } from "class-validator";
import { Eye, EyeOff, Mail, Phone, UserRound } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegistrationPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);

  const handleRegister = async () => {
    const dto = new RegisterDto();
    dto.name = name;
    dto.email = email;
    dto.mobile = mobile;
    dto.password = password;
    dto.confirmPassword = confirmPassword;
    const errors = await validate(dto);

    if (errors.length > 0) {
      console.log(errors);
      return;
    }
    console.log("Registration is valid");
  };

  const router = useRouter();

  return (
    <div>
      <main
        className="registration-background ml-4 min-h-screen w-full overflow-y-auto"
        style={{
          backgroundImage: "url('/images/bg.png')",
        }}
      >
        <div className="relative left-[-360px]">
          <div className="ml-155 flex flex-col items-start px-2 pb-10 pt-[90px] ">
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

          <div className="mx-auto flex w-[90%] max-w-[450px] flex-col gap-[14px] sm:w-[70%] lg:w-[30%]">
            {/* Name */}
            <Input
              value={name}
              onChange={setName}
              labelText="Name"
              errorText="Please enter your name."
              suffixIcon={<UserRound size={20} />}
            />

            {/* Email */}
            <Input
              value={email}
              onChange={setEmail}
              labelText="Email"
              errorText="Please enter your email."
              keyboardType="email"
              suffixIcon={<Mail size={20} />}
            />

            {/* Mobile Number */}
            <Input
              value={mobile}
              onChange={setMobile}
              labelText="Mobile Number"
              errorText="Please enter your mobile number."
              keyboardType="tel"
              suffixIcon={<Phone size={20} />}
            />

            {/* Password */}
            <Input
              value={password}
              onChange={setPassword}
              labelText="Password"
              errorText="Please enter your password."
              isObscure={isPasswordHidden}
              suffixIcon={
                isPasswordHidden ? <EyeOff size={20} /> : <Eye size={20} />
              }
              onSuffixPressed={() => setIsPasswordHidden(!isPasswordHidden)}
            />

            {/* Confirm Password */}
            <Input
              value={confirmPassword}
              onChange={setConfirmPassword}
              labelText="Confirm Password"
              errorText="Please confirm your password."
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
              onClick={handleRegister}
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
