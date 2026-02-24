import React, { useState } from "react";
import { useOrganization } from "../../contexts/OrganizationContext";

export const SignupFlow: React.FC = () => {
    const { organization, isLoading } = useOrganization();
    const [referralCode, setReferralCode] = useState("");

    if (isLoading) return <div>Loading branded experience...</div>;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
                {organization?.brandingConfig.logoUrl && (
                    <img
                        src={organization.brandingConfig.logoUrl}
                        alt={organization.name}
                        className="h-12 mx-auto mb-6"
                    />
                )}

                <h1 className="text-2xl font-bold text-center mb-2" style={{ color: "var(--primary)" }}>
                    {organization ? `Welcome to ${organization.name}` : "Welcome to BankNexus"}
                </h1>

                <p className="text-gray-600 text-center mb-8">
                    {organization?.brandingConfig.welcomeMessage || "Sign up for your secure banking account."}
                </p>

                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input
                            type="email"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            placeholder="you@example.com"
                        />
                    </div>

                    {!organization && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Referral Code</label>
                            <input
                                type="text"
                                value={referralCode}
                                onChange={(e) => setReferralCode(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                placeholder="Enter bank referral code"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        style={{ backgroundColor: "var(--primary)" }}
                    >
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
};
