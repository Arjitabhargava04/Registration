import SelfRegistrationForm from "../components/registration/SelfRegistrationForm";

export default function SelfRegistration() {
    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col items-center justify-center p-6 md:p-12">
            <div className="w-full max-w-5xl bg-white shadow-2xl shadow-gray-200/50 rounded-2xl p-8 md:p-12 border border-white">
                <div className="mb-10 text-center border-b border-gray-100 pb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Clinic Registration</h1>
                    <p className="text-gray-500 mt-3 text-lg">Enter your clinic details to join our network.</p>
                </div>

                <SelfRegistrationForm />
            </div>

            <div className="mt-8 text-center text-sm text-gray-400">
                &copy; {new Date().getFullYear()} Demo Admin. All rights reserved.
            </div>
        </div>
    );
}
