
"use client";

import {
  Check,
  ChevronDown,
  Fingerprint,
  Globe2,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { LoginForm } from "@/components/auth/login-form";
import {
  supportedLanguages,
  useLanguage,
  type Language,
} from "@/contexts/language-context";

export type LoginLanguage = Language;

export const loginTranslations = {
  en: {
    signIn: "Sign In",
    email: "Email address",
    emailPlaceholder: "Enter your email",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot password?",
    rememberMe: "Remember me",
    signingIn: "Signing in...",
    createAccount: "Create account",
    noAccount: "Don't have an account?",
    passkeyTitle: "Go passwordless with a passkey",
    passkeyDescription:
      "No more having to remember a password. Use a passkey to sign in with your face, fingerprint, or device screen lock.",
    createPasskey: "Create a passkey",
    comingSoon: "Passkey sign-in is coming soon.",
    downloadTitle: "Banking wherever you go",
    downloadDescription:
      "Manage your banking experience securely from your device.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Download on the",
    getItOn: "GET IT ON",
    unavailableTitle: "Not available in your region",
    unavailableDescription:
      "The Northstar Banking mobile app is currently unavailable in your region. You can continue using our web application.",
    gotIt: "Got it",
    secureBanking: "Secure online banking",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    error: "Incorrect email address or password.",
  },

  fr: {
    signIn: "Connexion",
    email: "Adresse e-mail",
    emailPlaceholder: "Saisissez votre e-mail",
    password: "Mot de passe",
    passwordPlaceholder: "Saisissez votre mot de passe",
    forgotPassword: "Mot de passe oublié ?",
    rememberMe: "Se souvenir de moi",
    signingIn: "Connexion...",
    createAccount: "Créer un compte",
    noAccount: "Vous n'avez pas de compte ?",
    passkeyTitle: "Connectez-vous sans mot de passe",
    passkeyDescription:
      "Utilisez votre visage, votre empreinte digitale ou le verrouillage de votre appareil pour vous connecter.",
    createPasskey: "Créer une clé d'accès",
    comingSoon: "La connexion par clé d'accès arrive bientôt.",
    downloadTitle: "Votre banque partout",
    downloadDescription:
      "Gérez vos opérations bancaires depuis votre appareil.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Télécharger sur",
    getItOn: "DISPONIBLE SUR",
    unavailableTitle: "Indisponible dans votre région",
    unavailableDescription:
      "L'application mobile Northstar Banking n'est pas encore disponible dans votre région. Vous pouvez utiliser notre application web.",
    gotIt: "Compris",
    secureBanking: "Banque en ligne sécurisée",
    privacy: "Confidentialité",
    terms: "Conditions",
    support: "Assistance",
    error: "Adresse e-mail ou mot de passe incorrect.",
  },

  es: {
    signIn: "Iniciar sesión",
    email: "Correo electrónico",
    emailPlaceholder: "Introduce tu correo",
    password: "Contraseña",
    passwordPlaceholder: "Introduce tu contraseña",
    forgotPassword: "¿Olvidaste tu contraseña?",
    rememberMe: "Recordarme",
    signingIn: "Iniciando sesión...",
    createAccount: "Crear cuenta",
    noAccount: "¿No tienes una cuenta?",
    passkeyTitle: "Accede sin contraseña",
    passkeyDescription:
      "Utiliza tu rostro, huella digital o bloqueo del dispositivo para iniciar sesión.",
    createPasskey: "Crear una clave de acceso",
    comingSoon: "El acceso con clave estará disponible pronto.",
    downloadTitle: "Tu banco donde estés",
    downloadDescription:
      "Gestiona tu banca de forma segura desde tu dispositivo.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Descargar en",
    getItOn: "DISPONIBLE EN",
    unavailableTitle: "No disponible en tu región",
    unavailableDescription:
      "La aplicación móvil Northstar Banking aún no está disponible en tu región. Puedes seguir utilizando nuestra aplicación web.",
    gotIt: "Entendido",
    secureBanking: "Banca en línea segura",
    privacy: "Privacidad",
    terms: "Términos",
    support: "Soporte",
    error: "Correo o contraseña incorrectos.",
  },

  de: {
    signIn: "Anmelden",
    email: "E-Mail-Adresse",
    emailPlaceholder: "E-Mail eingeben",
    password: "Passwort",
    passwordPlaceholder: "Passwort eingeben",
    forgotPassword: "Passwort vergessen?",
    rememberMe: "Angemeldet bleiben",
    signingIn: "Anmeldung...",
    createAccount: "Konto erstellen",
    noAccount: "Noch kein Konto?",
    passkeyTitle: "Ohne Passwort anmelden",
    passkeyDescription:
      "Melden Sie sich mit Gesichtserkennung, Fingerabdruck oder Gerätesperre an.",
    createPasskey: "Passkey erstellen",
    comingSoon: "Passkey-Anmeldung kommt bald.",
    downloadTitle: "Banking für unterwegs",
    downloadDescription:
      "Verwalten Sie Ihre Bankgeschäfte sicher auf Ihrem Gerät.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Laden im",
    getItOn: "JETZT BEI",
    unavailableTitle: "In Ihrer Region nicht verfügbar",
    unavailableDescription:
      "Die Northstar Banking App ist in Ihrer Region derzeit nicht verfügbar. Sie können weiterhin unsere Webanwendung nutzen.",
    gotIt: "Verstanden",
    secureBanking: "Sicheres Online-Banking",
    privacy: "Datenschutz",
    terms: "Bedingungen",
    support: "Support",
    error: "E-Mail-Adresse oder Passwort falsch.",
  },

  pt: {
    signIn: "Entrar",
    email: "E-mail",
    emailPlaceholder: "Digite seu e-mail",
    password: "Senha",
    passwordPlaceholder: "Digite sua senha",
    forgotPassword: "Esqueceu a senha?",
    rememberMe: "Lembrar de mim",
    signingIn: "Entrando...",
    createAccount: "Criar conta",
    noAccount: "Não tem uma conta?",
    passkeyTitle: "Entre sem senha",
    passkeyDescription:
      "Use seu rosto, impressão digital ou bloqueio do dispositivo para entrar.",
    createPasskey: "Criar chave de acesso",
    comingSoon: "O acesso por chave estará disponível em breve.",
    downloadTitle: "Seu banco onde você estiver",
    downloadDescription:
      "Gerencie suas operações bancárias com segurança.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Baixar na",
    getItOn: "DISPONÍVEL NO",
    unavailableTitle: "Indisponível na sua região",
    unavailableDescription:
      "O aplicativo Northstar Banking ainda não está disponível na sua região. Continue usando nosso aplicativo web.",
    gotIt: "Entendi",
    secureBanking: "Banco online seguro",
    privacy: "Privacidade",
    terms: "Termos",
    support: "Suporte",
    error: "E-mail ou senha incorretos.",
  },
};

export default function LoginPage() {
  const { language, setLanguage, isLanguageReady } = useLanguage();

  const [languageOpen, setLanguageOpen] = useState(false);
  const [storeDialogOpen, setStoreDialogOpen] = useState(false);
  const [passkeyDialogOpen, setPasskeyDialogOpen] = useState(false);

  const t = loginTranslations[language];

  const selectedLanguage =
    supportedLanguages.find((item) => item.code === language) ??
    supportedLanguages[0];

  function closeDialog() {
    setStoreDialogOpen(false);
    setPasskeyDialogOpen(false);
  }

  return (
    <main className="min-h-screen bg-[#f3f7f8] text-[#173743]">
      <header className="relative z-20 border-b border-[#e6edef] bg-white">
        <div className="mx-auto flex h-[66px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Image
            src="/northstar-logo.png"
            alt="NorthstarBank — Your Trust. Our Priority."
            width={210}
            height={105}
            priority
            className="h-auto w-[140px] object-contain sm:w-[165px]"
          />

          <div className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((current) => !current)}
              aria-expanded={languageOpen}
              aria-label="Select language"
              disabled={!isLanguageReady}
              className="flex items-center gap-2 rounded-lg border border-[#e2e9ec] px-3 py-2 text-sm font-semibold text-[#29434d] transition hover:bg-[#f5f9fa] disabled:opacity-60"
            >
              <span className="text-lg">{selectedLanguage.flag}</span>
              <span>{selectedLanguage.name}</span>
              <ChevronDown size={15} />
            </button>

            {languageOpen && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-[205px] overflow-hidden rounded-xl border border-[#e2e8eb] bg-white py-1 shadow-xl">
                {supportedLanguages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLanguage(item.code);
                      setLanguageOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-[#f2f7f9]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-lg">{item.flag}</span>
                      {item.name}
                    </span>
                    {language === item.code && <Check size={16} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-126px)] max-w-[1200px] items-center gap-8 px-5 py-7 sm:px-8 lg:grid-cols-[1fr_440px] lg:gap-16 lg:py-8">
        {/* Left introduction panel */}
        <section className="hidden lg:block">
          <div className="max-w-[570px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce9ec] bg-white px-3.5 py-2 text-xs font-semibold text-[#47717e]">
              <ShieldCheck size={15} className="text-[#00799a]" />
              {t.secureBanking}
            </div>

            <h1 className="max-w-[550px] text-[42px] font-semibold leading-[1.15] tracking-[-1.8px] text-[#173743] xl:text-[48px]">
              Banking made
              <span className="block text-[#00799a]">simple and secure.</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#6b7e85]">
              A clearer way to manage your money. Access your accounts and
              banking services securely, wherever life takes you.
            </p>

            <div className="mt-9 flex items-center gap-4 rounded-2xl border border-[#e2eaed] bg-white p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f7] text-[#00799a]">
                <LockKeyhole size={21} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#24414b]">
                  Your security comes first
                </p>
                <p className="mt-1 text-xs leading-5 text-[#788990]">
                  Secure access to your banking from any device.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf5f7] text-[#00799a]">
                <Smartphone size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#29434d]">
                  {t.downloadTitle}
                </p>
                <p className="text-xs text-[#7b8b91]">
                  {t.downloadDescription}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 pl-[52px]">
              <button
                type="button"
                onClick={() => setStoreDialogOpen(true)}
                aria-label="App Store availability"
                className="transition hover:opacity-80"
              >
                <Image
                  src="/images/app-store-badge.png"
                  alt="Download on the App Store"
                  width={125}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => setStoreDialogOpen(true)}
                aria-label="Google Play availability"
                className="transition hover:opacity-80"
              >
                <Image
                  src="/images/google-play-badge.png"
                  alt="Get it on Google Play"
                  width={125}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Login panel */}
        <section className="mx-auto w-full max-w-[440px]">
          <div className="rounded-[22px] border border-[#e2e9ec] bg-white p-5 shadow-[0_16px_50px_rgba(20,57,69,0.07)] sm:p-8">
            <div className="mb-6 text-center lg:text-left">
              <div className="mb-4 flex justify-center lg:hidden">
                <Image
                  src="/northstar-logo.png"
                  alt="NorthstarBank"
                  width={190}
                  height={95}
                  className="h-auto w-[150px] object-contain"
                />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[1.8px] text-[#0080a0]">
                Welcome back
              </p>

              <h2 className="text-[27px] font-semibold tracking-[-0.8px] text-[#173743]">
                {t.signIn}
              </h2>

              <p className="mt-1.5 text-sm text-[#849198]">
                Sign in to access your online banking.
              </p>
            </div>

            <LoginForm language={language} />

            <div className="my-5 h-px bg-[#edf1f2]" />

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5f7] text-[#00799a]">
                <Fingerprint size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#29434d]">
                  {t.passkeyTitle}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-[#839198]">
                  {t.passkeyDescription}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPasskeyDialogOpen(true)}
              className="mt-3 text-xs font-bold text-[#00799a] hover:underline"
            >
              {t.createPasskey}
            </button>

            {/* Mobile app download links */}
            <div className="mt-5 border-t border-[#edf1f2] pt-4 lg:hidden">
              <p className="mb-3 text-center text-xs font-semibold text-[#687b83]">
                {t.downloadTitle}
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStoreDialogOpen(true)}
                  aria-label="App Store availability"
                  className="transition hover:opacity-80"
                >
                  <Image
                    src="/images/app-store-badge.png"
                    alt="Download on the App Store"
                    width={120}
                    height={39}
                    className="h-[36px] w-auto object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setStoreDialogOpen(true)}
                  aria-label="Google Play availability"
                  className="transition hover:opacity-80"
                >
                  <Image
                    src="/images/google-play-badge.png"
                    alt="Get it on Google Play"
                    width={120}
                    height={39}
                    className="h-[36px] w-auto object-contain"
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#829198]">
            <ShieldCheck size={15} className="text-[#00799a]" />
            {t.secureBanking}
          </div>
        </section>
      </div>

      <footer className="border-t border-[#e3eaed] bg-white px-5 py-4">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 text-center text-xs text-[#87949a] sm:flex-row">
          <span>© {new Date().getFullYear()} Northstar Banking</span>

          <div className="flex items-center gap-5">
            <span>{t.privacy}</span>
            <span>{t.terms}</span>
            <span>{t.support}</span>
          </div>
        </div>
      </footer>

      {(storeDialogOpen || passkeyDialogOpen) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001d29]/65 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-dialog-title"
            className="relative w-full max-w-[420px] rounded-[22px] bg-white p-7 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-full p-2 text-[#718087] hover:bg-[#eef4f6]"
            >
              <X size={20} />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e9f3f6] text-[#006b7d]">
              {storeDialogOpen ? (
                <Globe2 size={27} />
              ) : (
                <LockKeyhole size={27} />
              )}
            </div>

            <h2
              id="login-dialog-title"
              className="mt-4 text-xl font-bold text-[#173743]"
            >
              {storeDialogOpen ? t.unavailableTitle : t.passkeyTitle}
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#66777e]">
              {storeDialogOpen
                ? t.unavailableDescription
                : t.comingSoon}
            </p>

            <button
              type="button"
              onClick={closeDialog}
              className="mt-6 h-11 w-full rounded-xl bg-[#003b4d] text-sm font-bold text-white transition hover:bg-[#002c3a]"
            >
              {t.gotIt}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
