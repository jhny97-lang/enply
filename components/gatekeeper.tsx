"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Lock, Heart } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import confetti from "canvas-confetti"

interface GatekeeperProps {
  onSuccess: () => void
}

export function Gatekeeper({ onSuccess }: GatekeeperProps) {
  const [code, setCode] = useState("")
  const [error, setError] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (code.toUpperCase() === "ALTRUISM2026") {
      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E6E6FA", "#87CEEB", "#F5F5DC", "#DDA0DD", "#B0E0E6"]
      })
      
      setTimeout(() => {
        onSuccess()
      }, 800)
    } else {
      setError(true)
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ 
          scale: 1, 
          y: 0,
          x: isShaking ? [0, -10, 10, -10, 10, 0] : 0
        }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 20,
          x: { duration: 0.4 }
        }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-3xl shadow-xl p-8 md:p-10 border border-border/50">
          {/* Icon */}
          <motion.div 
            className="flex justify-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <div className="w-20 h-20 rounded-full bg-lavender flex items-center justify-center">
              <Lock className="w-8 h-8 text-primary" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <h1 className="text-xl md:text-2xl font-semibold text-foreground mb-2 text-balance">
              앨트루이즘 회원을 위한 비밀 생존키트
            </h1>
            <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
              <Heart className="w-4 h-4 text-primary fill-primary/30" />
              사회복지사를 위한 특별한 공간
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Input
                type="text"
                placeholder="참여 코드를 입력해주세요"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value)
                  setError(false)
                }}
                className={`h-14 text-center text-lg rounded-full bg-input/50 border-2 transition-all ${
                  error 
                    ? "border-destructive focus-visible:ring-destructive" 
                    : "border-border focus-visible:ring-primary"
                }`}
                aria-label="참여 코드 입력"
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-destructive text-sm text-center mt-2"
                >
                  올바른 참여 코드를 입력해주세요
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button 
                type="submit" 
                className="w-full h-14 rounded-full text-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
              >
                입장하기
              </Button>
            </motion.div>
          </form>
        </div>

        {/* Decorative element */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-muted-foreground text-sm mt-6"
        >
          따뜻한 마음으로 함께해요 ✨
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
