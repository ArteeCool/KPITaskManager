import {
    CheckCircle2,
    Users,
    TrendingUp,
    Zap,
    Shield,
    Clock,
} from "lucide-react";
import { motion } from "motion/react";

const Home = () => {
    return (
        <div className="flex-1">
            <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-foreground">
                <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
                                Керуйте завданнями
                                <span className="block text-primary-200">
                                    легко та ефективно
                                </span>
                            </h1>
                            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                                Організуйте роботу, відстежуйте прогрес та
                                досягайте цілей разом з командою. Простий
                                інструмент для складних завдань.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-base-50 transition-all transform hover:scale-105 shadow-lg">
                                    Почати безкоштовно
                                </button>
                                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-all">
                                    Дізнатись більше
                                </button>
                            </div>
                            <div className="mt-8 flex items-center gap-8 text-sm text-primary-50">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-primary-200" />
                                    <span>Безкоштовно 14 днів</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-primary-200" />
                                    <span>Без кредитної картки</span>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center"
                        >
                            <div className="relative border border-border rounded-4xl w-96 h-fit flex flex-col p-10 bg-card shadow-xl">
                                <h1 className="text-2xl font-semibold text-foreground">
                                    Today's Tasks
                                </h1>

                                <div className="border border-border mt-4 rounded-xl px-6 py-3 flex items-center gap-4 cursor-pointer bg-background hover:bg-accent transition-colors">
                                    <div className="w-2 h-2 bg-foreground rounded-full" />
                                    <p className="text-foreground">
                                        Design homepage mockup
                                    </p>
                                    <p className="text-sm text-foreground/50 absolute right-14">
                                        2h
                                    </p>
                                </div>

                                <div className="border border-border mt-4 rounded-xl px-6 py-3 flex items-center gap-4 cursor-pointer bg-background hover:bg-accent transition-colors">
                                    <div className="w-2 h-2 bg-foreground rounded-full" />
                                    <p className="text-foreground">
                                        Team standup meeting
                                    </p>
                                    <p className="text-sm text-foreground/50 absolute right-14">
                                        30m
                                    </p>
                                </div>

                                <div className="border border-border mt-4 rounded-xl px-6 py-3 flex items-center gap-4 cursor-pointer bg-background">
                                    <div className="w-2 h-2 bg-foreground rounded-full" />
                                    <p className="text-foreground/40 line-through">
                                        Review pull requests
                                    </p>
                                    <p className="text-sm text-foreground/50 absolute right-14">
                                        Done
                                    </p>
                                </div>

                                <div className="absolute left-3 -bottom-5 -rotate-6 border border-border backdrop-blur-sm mt-4 rounded-xl px-6 py-3 flex items-center gap-3 bg-card shadow-lg">
                                    <Users className="text-primary" />
                                    <p className="text-foreground">
                                        Team Collaboration
                                    </p>
                                </div>

                                <div className="absolute -right-16 bottom-20 border border-border backdrop-blur-sm mt-4 rounded-xl px-6 py-3 flex items-center gap-3 bg-card shadow-lg">
                                    <Users className="text-primary" />
                                    <p className="text-foreground">
                                        Fast and Easy
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold text-foreground mb-4">
                            Все необхідне для продуктивності
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Потужні інструменти для управління проєктами та
                            командної роботи
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: (
                                    <Zap className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Швидкість роботи",
                                desc: "Інтуїтивний інтерфейс дозволяє створювати та керувати завданнями за лічені секунди",
                            },
                            {
                                icon: (
                                    <Users className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Командна робота",
                                desc: "Співпрацюйте з колегами в реальному часі та тримайте всіх в курсі справ",
                            },
                            {
                                icon: (
                                    <TrendingUp className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Аналітика",
                                desc: "Відстежуйте прогрес та аналізуйте продуктивність за допомогою детальних звітів",
                            },
                            {
                                icon: (
                                    <Clock className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Дедлайни",
                                desc: "Встановлюйте терміни виконання та отримуйте нагадування про важливі завдання",
                            },
                            {
                                icon: (
                                    <Shield className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Безпека",
                                desc: "Ваші дані захищені найсучаснішими технологіями шифрування",
                            },
                            {
                                icon: (
                                    <CheckCircle2 className="w-6 h-6 text-primary-600" />
                                ),
                                title: "Простота",
                                desc: "Мінімалістичний дизайн без зайвих деталей - фокус на головному",
                            },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="p-8 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow"
                            >
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-muted">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="grid md:grid-cols-4 gap-8 text-center"
                    >
                        <div>
                            <div className="text-5xl font-bold text-primary-600 mb-2">
                                50K+
                            </div>
                            <div className="text-muted-foreground">
                                Активних користувачів
                            </div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-primary-600 mb-2">
                                1M+
                            </div>
                            <div className="text-muted-foreground">
                                Завершених завдань
                            </div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-primary-600 mb-2">
                                99.9%
                            </div>
                            <div className="text-muted-foreground">
                                Час роботи сервісу
                            </div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-primary-600 mb-2">
                                4.9/5
                            </div>
                            <div className="text-muted-foreground">
                                Рейтинг користувачів
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-foreground">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto px-6 text-center"
                >
                    <h2 className="text-4xl font-bold mb-6 text-white">
                        Готові підвищити продуктивність?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Приєднуйтесь до тисяч команд, які довіряють нам свої
                        проєкти
                    </p>
                    <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-base-50 transition-all transform hover:scale-105 shadow-lg">
                        Спробувати безкоштовно
                    </button>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
