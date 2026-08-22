import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, BookOpen, Lock, Plus, Edit2, Trash2, CreditCard, Landmark, CheckCircle, RefreshCw, AlertCircle, X, Check, Filter } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { db, auth } from "../firebase";
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc, onSnapshot, query, where } from "firebase/firestore";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "../AuthContext";

// Make sure to add VITE_STRIPE_PUBLIC_KEY to your env variables
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || "pk_test_placeholder");

export default function Courses() {
  const { isRtl } = useLanguage();
  const { editMode } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [showMyCourses, setShowMyCourses] = useState(false);
  
  // Wire transfer modal state
  const [showWireModal, setShowWireModal] = useState(false);
  const [selectedCourseForWire, setSelectedCourseForWire] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setIsAdmin(currentUser.email === 'ahmed.samir.elhussieny@gmail.com');
        
        // Fetch or create user profile
        try {
          const profileRef = doc(db, 'userProfiles', currentUser.uid);
          onSnapshot(profileRef, (docSnap) => {
            if (docSnap.exists()) {
              setUserProfile(docSnap.data());
              if (docSnap.data().isAdmin) setIsAdmin(true);
            } else {
              setDoc(profileRef, {
                uid: currentUser.uid,
                email: currentUser.email,
                displayName: currentUser.displayName,
                purchasedCourses: [],
                createdAt: Date.now(),
                updatedAt: Date.now()
              }).catch(e => console.error("Error creating profile:", e));
            }
          });
          
          // Fetch user's orders
          const ordersQuery = query(collection(db, 'orders'), where('uid', '==', currentUser.uid));
          onSnapshot(ordersQuery, (snapshot) => {
            const fetchedOrders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setOrders(fetchedOrders);
          });
          
        } catch (err) {
          console.error("Error setting up user:", err);
        }
      } else {
        setUserProfile(null);
        setIsAdmin(false);
        setOrders([]);
        setShowMyCourses(false);
      }
    });

    const unsubscribeCourses = onSnapshot(collection(db, "courses"), (snapshot) => {
      const fetchedCourses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCourses(fetchedCourses);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching courses:", err);
      setError("Failed to fetch courses. Please check your connection.");
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeCourses();
    };
  }, []);

  useEffect(() => {
    // Check for payment success
    const urlParams = new URLSearchParams(window.location.search);
    const paymentSuccess = urlParams.get('payment_success');
    const courseId = urlParams.get('courseId');
    const paymentCanceled = urlParams.get('payment_canceled');

    if (paymentSuccess && courseId && user) {
      // Create paid order
      const orderId = 'order_card_' + Date.now();
      setDoc(doc(db, "orders", orderId), {
        uid: user.uid,
        courseId: courseId,
        amount: 0, // In a real app, verify with server
        status: "paid",
        paymentMethod: "card",
        createdAt: Date.now()
      }).then(() => {
        alert(isRtl ? "تم الدفع بنجاح! شكراً لشرائك الكورس." : "Payment successful! Thank you for purchasing the course.");
        // Clear params
        window.history.replaceState({}, document.title, window.location.pathname);
      }).catch(err => {
        console.error("Failed to save order:", err);
      });
    } else if (paymentCanceled) {
      alert(isRtl ? "تم إلغاء عملية الدفع." : "Payment was canceled.");
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [user, isRtl]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err.message);
    }
  };
  
  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const courseData = {
        title: editingCourse.title,
        description: editingCourse.description,
        price: Number(editingCourse.price),
        imageUrl: editingCourse.imageUrl || "",
        trailerUrl: editingCourse.trailerUrl || "",
        videoUrl: editingCourse.videoUrl || "",
        authorId: user.uid, // Save the author ID
        updatedAt: Date.now(),
      };

      if (editingCourse.id) {
        await updateDoc(doc(db, "courses", editingCourse.id), courseData);
      } else {
        const newId = 'course_' + Date.now();
        await setDoc(doc(db, "courses", newId), {
          ...courseData,
          createdAt: Date.now()
        });
      }
      setIsEditing(false);
      setEditingCourse(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        await deleteDoc(doc(db, "courses", id));
      } catch (err: any) {
        setError(err.message);
      }
    }
  };

  const handleStripeCheckout = async (course: any) => {
    if (!user) {
      handleLogin();
      return;
    }
    
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          courseId: course.id,
          title: course.title,
          price: course.price,
          uid: user.uid
        }),
      });
      
      const { id, url, error } = await res.json();
      
      if (error) throw new Error(error);
      
      if (url) {
        window.location.href = url;
      }
    } catch (err: any) {
      console.error(err);
      alert("Payment failed to initialize: " + err.message);
    }
  };
  
  const handleWireTransfer = async () => {
    if (!user || !selectedCourseForWire) return;
    
    try {
      const orderId = 'order_' + Date.now();
      await setDoc(doc(db, "orders", orderId), {
        uid: user.uid,
        courseId: selectedCourseForWire.id,
        amount: selectedCourseForWire.price,
        status: "pending_wire",
        paymentMethod: "wire",
        createdAt: Date.now()
      });
      setShowWireModal(false);
      setSelectedCourseForWire(null);
      alert(isRtl ? "تم تقديم طلب التحويل البنكي بنجاح. سيتم تفعيل الكورس بعد تأكيد الدفع." : "Wire transfer request submitted. Course will be activated after payment confirmation.");
    } catch (err: any) {
      console.error(err);
      alert("Error: " + err.message);
    }
  };

  const displayedCourses = showMyCourses 
    ? courses.filter(course => course.authorId === user?.uid)
    : courses;

  return (
    <section id="courses" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-4 border border-blue-500/20">
              <GraduationCap className="w-3.5 h-3.5" />
              {isRtl ? "المقررات الأكاديمية" : "Academic Courses"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isRtl ? "التعلم المستمر وتطوير المهارات" : "Continuous Learning & Skill Development"}
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              {isRtl
                ? "تصفح المقررات الدراسية واشترك لتعزيز مهاراتك الهندسية. شارك مقرراتك الخاصة مع الآخرين."
                : "Browse available courses and enroll to enhance your engineering skills. Share your own courses with others."}
            </p>
          </div>
          
          <div className="flex flex-col gap-3">
            {!user ? (
              <div className="flex justify-end">
                <button onClick={handleLogin} className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-700">
                  {isRtl ? "تسجيل الدخول" : "Sign In"}
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50">
                  {user.photoURL && <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-slate-700" />}
                  <div className="text-sm">
                    <div className="text-white font-medium text-xs">{user.displayName}</div>
                    <button onClick={handleLogout} className="text-[10px] text-slate-400 hover:text-white transition-colors">
                      {isRtl ? "تسجيل الخروج" : "Sign out"}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setShowMyCourses(!showMyCourses)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                      showMyCourses 
                        ? 'bg-blue-600 border-blue-500 text-white' 
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    {isRtl ? "مقرراتي" : "My Courses"}
                  </button>
                  
                  {editMode && (
                  <button 
                    onClick={() => {
                      setEditingCourse({ title: '', description: '', price: 0, imageUrl: '', videoUrl: '', trailerUrl: '' });
                      setIsEditing(true);
                    }}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    {isRtl ? "إضافة كورس" : "Add Course"}
                  </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-8 flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg text-sm border border-red-400/20">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}
        
        {isEditing && editingCourse && user && (
          <div className="mb-12 bg-slate-800/80 border border-slate-700 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">
                {editingCourse.id ? (isRtl ? "تعديل الكورس" : "Edit Course") : (isRtl ? "إضافة كورس جديد" : "Add New Course")}
              </h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white bg-slate-900 rounded-full p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveCourse} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                  <input required type="text" value={editingCourse.title} onChange={e => setEditingCourse({...editingCourse, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Price (USD)</label>
                  <input required type="number" min="0" step="0.01" value={editingCourse.price} onChange={e => setEditingCourse({...editingCourse, price: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea required rows={4} value={editingCourse.description} onChange={e => setEditingCourse({...editingCourse, description: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Image URL (Optional)</label>
                  <input type="url" value={editingCourse.imageUrl} onChange={e => setEditingCourse({...editingCourse, imageUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="https://example.com/image.jpg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Video URL / Content Link (Optional)</label>
                  <input type="url" value={editingCourse.videoUrl} onChange={e => setEditingCourse({...editingCourse, videoUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="https://youtube.com/..." />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Trailer Video URL (Optional, MP4)</label>
                  <input type="url" value={editingCourse.trailerUrl || ''} onChange={e => setEditingCourse({...editingCourse, trailerUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="https://example.com/trailer.mp4" />
                </div>
              </div>
              <div className="flex justify-end pt-4">

                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 text-slate-400 hover:text-white transition-colors mr-4">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
                  {isRtl ? "حفظ الكورس" : "Save Course"}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-24">
            <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : displayedCourses.length === 0 ? (
          <div className="text-center py-24 bg-slate-800/30 rounded-2xl border border-slate-800 border-dashed">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">
              {showMyCourses 
                ? (isRtl ? "لم تقم بإضافة أي كورسات بعد." : "You haven't added any courses yet.") 
                : (isRtl ? "لا توجد كورسات متاحة حالياً." : "No courses available right now.")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedCourses.map((course, index) => {
              // Check permissions
              const isAuthor = user && course.authorId === user.uid;
              const canEdit = editMode;
              
              // Check if user has bought or is pending
              const hasPurchased = userProfile?.purchasedCourses?.includes(course.id) || orders.find(o => o.courseId === course.id && o.status === 'paid');
              const isPending = orders.find(o => o.courseId === course.id && o.status === 'pending_wire');
              
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden flex flex-col group hover:border-blue-500/50 transition-colors"
                >
                  
                  <div className="h-48 bg-slate-900 relative overflow-hidden group/video">
                    {course.trailerUrl ? (
                      <video 
                        src={course.trailerUrl} 
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover/video:opacity-100 transition-opacity duration-500 z-10" 
                        muted 
                        loop 
                        playsInline
                        onMouseEnter={(e) => (e.target as HTMLVideoElement).play().catch(() => {})}
                        onMouseLeave={(e) => {
                          (e.target as HTMLVideoElement).pause();
                          (e.target as HTMLVideoElement).currentTime = 0;
                        }}
                      />
                    ) : null}
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-slate-700" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700 text-emerald-400 font-bold z-20">

                      ${course.price.toFixed(2)}
                    </div>
                    {isAuthor && (
                      <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm px-2 py-1 rounded border border-blue-500 text-white text-xs font-medium">
                        {isRtl ? "كورس خاص بك" : "Your Course"}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-slate-400 text-sm mb-6 flex-grow line-clamp-3">{course.description}</p>
                    
                    {canEdit && (
                      <div className="flex gap-2 mb-4 pt-4 border-t border-slate-700/50">
                        <button onClick={() => { setEditingCourse(course); setIsEditing(true); }} className="flex-1 bg-slate-700/50 hover:bg-slate-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-slate-600">
                          <Edit2 className="w-4 h-4" /> {isRtl ? "تعديل" : "Edit"}
                        </button>
                        <button onClick={() => handleDeleteCourse(course.id)} className="flex-1 bg-red-900/30 hover:bg-red-800/60 text-red-300 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-red-900/50">
                          <Trash2 className="w-4 h-4" /> {isRtl ? "حذف" : "Delete"}
                        </button>
                      </div>
                    )}
                    
                    {!isAuthor && (
                      <div className={canEdit ? "" : "pt-4 border-t border-slate-700/50"}>
                        {hasPurchased ? (
                          <a 
                            href={course.videoUrl || "#"} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full block text-center bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 py-3 rounded-lg font-medium transition-colors"
                          >
                            {isRtl ? "الذهاب للكورس" : "Access Course"}
                          </a>
                        ) : isPending ? (
                          <div className="w-full text-center bg-amber-500/10 text-amber-400 border border-amber-500/20 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                            <Lock className="w-4 h-4" />
                            {isRtl ? "في انتظار التحويل البنكي" : "Pending Wire Transfer"}
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-2">
                            <button 
                              onClick={() => handleStripeCheckout(course)}
                              className="bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex flex-col items-center justify-center gap-1 shadow-lg shadow-blue-500/10"
                            >
                              <CreditCard className="w-4 h-4" />
                              <span>Card</span>
                            </button>
                            <button 
                              onClick={() => {
                                if (!user) handleLogin();
                                else {
                                  setSelectedCourseForWire(course);
                                  setShowWireModal(true);
                                }
                              }}
                              className="bg-slate-700 hover:bg-slate-600 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex flex-col items-center justify-center gap-1 border border-slate-600"
                            >
                              <Landmark className="w-4 h-4" />
                              <span>Wire</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Wire Transfer Modal */}
      <AnimatePresence>
        {showWireModal && selectedCourseForWire && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Landmark className="text-blue-400" /> 
                {isRtl ? "تفاصيل التحويل البنكي" : "Wire Transfer Details"}
              </h3>
              
              <div className="bg-slate-800 rounded-lg p-4 mb-6 text-sm text-slate-300 space-y-2 font-mono border border-slate-700">
                <p><span className="text-slate-500 font-sans">Bank:</span> Global Engineering Bank</p>
                <p><span className="text-slate-500 font-sans">Account Name:</span> Ahmed El-Hussieny</p>
                <p><span className="text-slate-500 font-sans">IBAN:</span> EG0000000000000000000000</p>
                <p><span className="text-slate-500 font-sans">SWIFT:</span> GENBEGCX</p>
                <p className="pt-3 border-t border-slate-700 mt-3 flex items-center justify-between">
                  <span className="text-slate-400 font-sans font-medium">Amount to transfer:</span> 
                  <strong className="text-emerald-400 font-sans text-xl">${selectedCourseForWire.price.toFixed(2)}</strong>
                </p>
              </div>
              
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                {isRtl 
                  ? "يرجى تحويل المبلغ المطلوب إلى الحساب المذكور أعلاه، ثم النقر على تأكيد. سيتم مراجعة الطلب وتفعيل الكورس الخاص بك في أقرب وقت." 
                  : "Please transfer the exact amount to the account above, then click confirm. We will review your transfer and activate your course access shortly."}
              </p>
              
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setShowWireModal(false)}
                  className="px-4 py-2 text-slate-300 hover:text-white transition-colors"
                >
                  {isRtl ? "إلغاء" : "Cancel"}
                </button>
                <button 
                  onClick={handleWireTransfer}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <Check className="w-4 h-4" />
                  {isRtl ? "تأكيد التحويل" : "Confirm Transfer"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
