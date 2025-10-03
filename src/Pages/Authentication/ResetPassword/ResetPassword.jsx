import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, Loader2, KeyRound } from "lucide-react";
import { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { authAPI } from "../../../services/api";
import { toast } from "sonner";

const resetSchema = yup.object().shape({
  resetCode: yup.string().required("Reset code is required").length(6, "Reset code must be 6 digits"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  newPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .required("Password is required"),
});

export default function ResetPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: verify code, 2: set new password

  const verifyFormik = useFormik({
    initialValues: {
      resetCode: "",
    },
    validationSchema: yup.object().shape({
      resetCode: yup.string().required("Reset code is required"),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const response = await authAPI.verifyResetCode(values.resetCode);
        if (response.data?.status === "Success") {
          toast.success("Code verified successfully!");
          setStep(2);
        }
      } catch (error) {
        console.error("Verify code error:", error);
        toast.error(error.response?.data?.message || "Invalid reset code");
      } finally {
        setIsLoading(false);
      }
    },
  });

  const resetFormik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    validationSchema: yup.object().shape({
      email: yup.string().email("Invalid email address").required("Email is required"),
      newPassword: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .matches(/[a-z]/, "Password must contain at least one lowercase letter")
        .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
        .matches(/[0-9]/, "Password must contain at least one number")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const response = await authAPI.resetPassword(values.email, values.newPassword);
        if (response.data?.token) {
          toast.success("Password reset successfully!");
          setTimeout(() => {
            window.location.href = "/login";
          }, 1000);
        }
      } catch (error) {
        console.error("Reset password error:", error);
        toast.error(error.response?.data?.message || "Failed to reset password");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-yellow-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Reset Password</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {step === 1 ? "Enter the code sent to your email" : "Create your new password"}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          {/* Step indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 1 ? "bg-yellow-500 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"
              }`}>
                1
              </div>
              <div className={`h-1 w-12 ${step >= 2 ? "bg-yellow-500" : "bg-gray-200 dark:bg-gray-700"}`} />
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 2 ? "bg-yellow-500 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"
              }`}>
                2
              </div>
            </div>
          </div>

          {step === 1 ? (
            <form onSubmit={verifyFormik.handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reset Code
                </label>
                <div className="relative">
                  <input
                    type="text"
                    {...verifyFormik.getFieldProps("resetCode")}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center text-2xl tracking-widest font-semibold focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    placeholder="000000"
                    maxLength="6"
                  />
                  <KeyRound className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                </div>
                {verifyFormik.touched.resetCode && verifyFormik.errors.resetCode && (
                  <p className="mt-2 text-sm text-red-500">{verifyFormik.errors.resetCode}</p>
                )}
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Enter the 6-digit code sent to your email
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <span>Verify Code</span>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={resetFormik.handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  {...resetFormik.getFieldProps("email")}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                />
                {resetFormik.touched.email && resetFormik.errors.email && (
                  <p className="mt-2 text-sm text-red-500">{resetFormik.errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...resetFormik.getFieldProps("newPassword")}
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    placeholder="Enter new password"
                  />
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {resetFormik.touched.newPassword && resetFormik.errors.newPassword && (
                  <p className="mt-2 text-sm text-red-500">{resetFormik.errors.newPassword}</p>
                )}
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Password must contain:</p>
                  <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1 ml-4">
                    <li className={resetFormik.values.newPassword.length >= 8 ? "text-green-500" : ""}>
                      • At least 8 characters
                    </li>
                    <li className={/[a-z]/.test(resetFormik.values.newPassword) ? "text-green-500" : ""}>
                      • One lowercase letter
                    </li>
                    <li className={/[A-Z]/.test(resetFormik.values.newPassword) ? "text-green-500" : ""}>
                      • One uppercase letter
                    </li>
                    <li className={/[0-9]/.test(resetFormik.values.newPassword) ? "text-green-500" : ""}>
                      • One number
                    </li>
                  </ul>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <span>Reset Password</span>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <a
              href="/login"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm"
            >
              Back to Login
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
