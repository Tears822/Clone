import { LoginPrompt } from "@/sections/HeroSection/components/LoginPrompt";
import { LoginForm } from "@/sections/HeroSection/components/LoginForm";

export const HeroContent = () => {
  return (
    <div className="absolute box-border caret-transparent flex text-left w-full m-auto -bottom-5 md:static md:block md:text-center md:w-auto md:my-0 md:bottom-auto">
      <div className="absolute box-border caret-transparent flex text-left w-full m-auto p-[15px] bottom-[75px]">
        <LoginPrompt />
        <LoginForm />
      </div>
    </div>
  );
};
