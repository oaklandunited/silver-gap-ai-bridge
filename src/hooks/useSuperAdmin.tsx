import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

/**
 * True only for accounts on the super admin allow-list.
 * The database enforces the same rule, so this is for the interface, not for safety.
 */
export const useSuperAdmin = () => {
  const { user, loading: authLoading } = useAuth();
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setIsSuperAdmin(false);
      setLoading(false);
      return;
    }

    let active = true;
    supabase
      .from("super_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        setIsSuperAdmin(!!data);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user, authLoading]);

  return { isSuperAdmin, loading: authLoading || loading, user };
};
