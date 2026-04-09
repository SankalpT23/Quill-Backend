import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import authImage from '@/assets/auth-side.png';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { AxiosError } from "axios";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !username)) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { email, password });
        login(res.data.token);
        toast.success("Welcome back!");
        navigate('/');
      } else {
        await api.post('/auth/register', { email, password, username });
        toast.success("Account created! Please sign in.");
        setIsLogin(true);
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data) {
        toast.error(typeof err.response.data === 'string' ? err.response.data : "Authentication failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-muted/50 rounded-xl pl-11 pr-4 py-3.5 text-sm font-sans outline-none border border-border/40 transition-all duration-300 focus:ring-2 focus:ring-primary/30 focus:border-primary/40 focus:bg-background hover:border-primary/20";

  return (
    <div className="min-h-screen bg-background page-transition flex">
      {/* Left side - image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden group">
        <img
          src={authImage}
          alt="Warm aesthetic workspace"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
          loading="lazy"
          width={960}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
        <div className="absolute bottom-12 left-12 right-12">
          <blockquote className="text-foreground/80 bg-background/60 backdrop-blur-md rounded-2xl p-6 hover:bg-background/70 transition-colors duration-500">
            <p className="font-serif text-xl italic leading-relaxed">
              "The scariest moment is always just before you start. After that, things can only get better."
            </p>
            <footer className="mt-3 text-sm text-muted-foreground">— Stephen King</footer>
          </blockquote>
        </div>
      </div>

      {/* Right side - form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-8 animate-fade-up">
          <div className="space-y-2">
            <Link to="/" className="font-serif text-2xl font-semibold text-foreground hover:text-primary transition-colors active:scale-95 inline-block">
              Quill
            </Link>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-6">
              {isLogin ? "Welcome back" : "Join Quill"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin ? "Continue where you left off." : "Start sharing your stories with the world."}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="relative animate-fade-up">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className={inputClass}
                />
              </div>
            )}

            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className={inputClass}
              />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors active:scale-90"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-sm text-primary link-underline hover:opacity-80 transition-opacity">
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:scale-[1.01] hover:shadow-md active:scale-[0.99] transition-all duration-200 disabled:opacity-70"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? "Sign in" : "Create account"}
                  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-3 text-muted-foreground">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:bg-muted/50 hover:border-primary/20 hover:shadow-sm active:scale-[0.97] transition-all duration-200 text-sm font-medium text-foreground">
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:bg-muted/50 hover:border-primary/20 hover:shadow-sm active:scale-[0.97] transition-all duration-200 text-sm font-medium text-foreground">
              Apple
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? "New to Quill?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary font-medium link-underline hover:opacity-80 transition-opacity"
            >
              {isLogin ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
