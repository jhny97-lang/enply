"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Folder, Heart, Sparkles, X, Copy, Check, Users, Target, Lightbulb } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24
    }
  }
}

const survivalKits = [
  {
    icon: Folder,
    title: "행정 생존키트",
    subtitle: "공문서, 기안문 등 행정의 템플릿",
    color: "bg-sky",
    iconColor: "text-accent-foreground",
    modalContent: "격식 있는 공문서와 기안문 작성을 위한 템플릿 모음입니다. 공공기관 톤앤매너로 즉시 변환하는 가이드를 제공합니다."
  },
  {
    icon: Sparkles,
    title: "AI 프롬프트 키트",
    subtitle: "사례관리 요약부터 프로그램 기획까지",
    color: "bg-lavender",
    iconColor: "text-primary",
    modalContent: "사례관리 상담 일지를 강점 중심으로 요약하거나, 12회기 프로그램 기획안을 단 10초 만에 생성하는 전용 프롬프트를 확인하세요."
  },
  {
    icon: Heart,
    title: "마음 생존키트",
    subtitle: "지친 당신을 위한 정서적 쉼표",
    color: "bg-secondary",
    iconColor: "text-secondary-foreground",
    modalContent: "업무에 지친 당신을 위한 정서적 쉼표입니다. 당신의 기분에 맞춘 다정한 위로와 셀프 케어 행동을 처방받으세요."
  }
]

const roadmapSteps = [
  {
    icon: Heart,
    step: "1",
    title: "정서적 연대와 AI를 통한 번아웃 방지",
  },
  {
    icon: Target,
    step: "2",
    title: "실무 전문가로의 도약",
  },
  {
    icon: Lightbulb,
    step: "3",
    title: "복지 시스템 개선 프로젝트",
  }
]

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  content: string
}

function Modal({ isOpen, onClose, title, content }: ModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-card rounded-3xl shadow-2xl p-6 md:p-8 max-w-md w-full pointer-events-auto border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="rounded-full hover:bg-muted"
                >
                  <X className="w-5 h-5" />
                  <span className="sr-only">닫기</span>
                </Button>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{content}</p>
              <Button
                onClick={handleCopy}
                className="w-full rounded-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    복사되었습니다
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    클립보드에 복사하기
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export function Dashboard() {
  const [activeModal, setActiveModal] = useState<number | null>(null)

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen p-4 md:p-8 lg:p-12"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Hero Section */}
        <motion.section variants={itemVariants} className="text-center">
          <motion.div 
            className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 rounded-full bg-lavender/50" />
            <Image
              src="/images/enply.jpg"
              alt="엔플리 프로필"
              fill
              className="rounded-full object-cover border-4 border-card shadow-lg"
              priority
            />
          </motion.div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4 text-balance leading-relaxed">
            사회복지사를 위한 복지를 실천하는 복지메이트,
            <br />
            <span className="text-primary">엔플리</span>입니다.
          </h1>
          <p className="text-muted-foreground text-lg">
            E공감 · N동행 · P설계 · L연결 · Y성장
          </p>
        </motion.section>

        {/* About Altruism Section */}
        <motion.section variants={itemVariants}>
          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm rounded-3xl overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-sky flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent-foreground" />
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                  우리들의 이타적 연대, 앨트루이즘(Altruism)
                </h2>
              </div>
              
              <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-foreground/90">
                &ldquo;우리가 먼저 복지받아야, 우리가 더 좋은 복지를 줄 수 있다&rdquo;
              </blockquote>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                현직 사회복지사가 직접 경험한 구조적 문제와 번아웃에서 시작된 실무 중심 커뮤니티입니다. 
                단순한 친목을 넘어 사회복지사가 전문성을 갖춘 &lsquo;복지 컨설턴트&rsquo;로 성장하고, 
                함께 현장의 구조를 바꾸는 건강한 생태계를 꿈꿉니다.
              </p>

              {/* Roadmap */}
              <div className="grid sm:grid-cols-3 gap-4">
                {roadmapSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    className="flex flex-col items-center text-center p-4 rounded-2xl bg-muted/50"
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <span className="text-primary font-bold">{step.step}</span>
                    </div>
                    <p className="text-sm text-foreground font-medium leading-snug">
                      {step.title}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Survival Kit Grid */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6 text-center">
            생존키트 모음
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {survivalKits.map((kit, index) => (
              <motion.div
                key={kit.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                custom={index}
              >
                <Card 
                  className="h-full border-0 shadow-lg bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all cursor-pointer rounded-3xl overflow-hidden group"
                  onClick={() => setActiveModal(index)}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <motion.div 
                      className={`w-16 h-16 rounded-full ${kit.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <kit.icon className={`w-7 h-7 ${kit.iconColor}`} />
                    </motion.div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      {kit.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {kit.subtitle}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer 
          variants={itemVariants}
          className="text-center pt-8 pb-4 text-muted-foreground text-sm"
        >
          <p className="flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-primary fill-primary/30" />
            따뜻한 마음으로 함께하는 앨트루이즘
          </p>
        </motion.footer>
      </div>

      {/* Modals */}
      {survivalKits.map((kit, index) => (
        <Modal
          key={kit.title}
          isOpen={activeModal === index}
          onClose={() => setActiveModal(null)}
          title={kit.title}
          content={kit.modalContent}
        />
      ))}
    </motion.div>
  )
}
