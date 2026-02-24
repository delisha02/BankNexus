import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

interface Organization {
    id: string;
    name: string;
    slug: string;
    brandingConfig: {
        primaryColor?: string;
        logoUrl?: string;
        welcomeMessage?: string;
    };
}

interface OrganizationContextType {
    organization: Organization | null;
    isLoading: boolean;
    error: string | null;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export const OrganizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [organization, setOrganization] = useState<Organization | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchOrg = async () => {
            const path = window.location.pathname;
            const slugMatch = path.match(/^\/([^\/]+)/);
            const slug = slugMatch ? slugMatch[1] : null;

            if (slug && !["signup", "login", "dashboard"].includes(slug)) {
                try {
                    const response = await axios.get(`http://localhost:3000/api/v1/organizations/${slug}`);
                    if (response.data.success) {
                        setOrganization(response.data.data);
                        // Apply theme dynamically
                        const root = document.documentElement;
                        if (response.data.data.brandingConfig.primaryColor) {
                            root.style.setProperty("--primary", response.data.data.brandingConfig.primaryColor);
                        }
                    }
                } catch (err) {
                    setError("Failed to load organization branding");
                }
            }
            setIsLoading(false);
        };

        fetchOrg();
    }, []);

    return (
        <OrganizationContext.Provider value={{ organization, isLoading, error }}>
            {children}
        </OrganizationContext.Provider>
    );
};

export const useOrganization = () => {
    const context = useContext(OrganizationContext);
    if (context === undefined) {
        throw new Error("useOrganization must be used within an OrganizationProvider");
    }
    return context;
};
