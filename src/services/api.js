import { supabase, isSupabaseConfigured } from './supabaseClient';

export const api = {
  isConfigured() {
    return isSupabaseConfigured;
  },

  // AUTH METHODS
  async signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (error) throw new Error(error.message);

    // If profile row doesn't automatically trigger, ensure profile row exists
    if (data.user) {
      const { error: profileErr } = await supabase.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName,
        university_email: email,
        personal_email: email,
      });
      if (profileErr) console.warn('Profile creation note:', profileErr.message);
    }

    return data;
  },

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new Error(error.message);
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  async getSession() {
    const { data } = await supabase.auth.getSession();
    return data.session;
  },

  // STATS
  async getStats() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) {
      return { total: 0, applied: 0, shortlisted: 0, interview: 0, selected: 0, rejected: 0 };
    }

    const { data, error } = await supabase
      .from('applications')
      .select('status')
      .eq('user_id', session.user.id);

    if (error) throw new Error(error.message);

    const stats = {
      total: data.length,
      applied: 0,
      shortlisted: 0,
      interview: 0,
      selected: 0,
      rejected: 0,
    };

    data.forEach((row) => {
      const key = row.status?.toLowerCase();
      if (stats.hasOwnProperty(key)) {
        stats[key]++;
      }
    });

    return stats;
  },

  // APPLICATIONS
  async getApplications(params = {}) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return [];

    let query = supabase
      .from('applications')
      .select('*')
      .eq('user_id', session.user.id);

    if (params.status && params.status !== 'All') {
      query = query.eq('status', params.status);
    }

    if (params.search && params.search.trim() !== '') {
      const term = `%${params.search.trim()}%`;
      query = query.or(`company.ilike.${term},role.ilike.${term},location.ilike.${term}`);
    }

    const sortBy = params.sortBy || 'date';
    const sortOrder = params.sortOrder === 'asc';
    query = query.order(sortBy, { ascending: sortOrder });

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data || [];
  },

  async createApplication(formData) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error('User not authenticated');

    const newRecord = {
      user_id: session.user.id,
      company: formData.company.trim(),
      role: formData.role.trim(),
      date: formData.date || new Date().toISOString().split('T')[0],
      location: formData.location?.trim() || 'N/A',
      link: formData.link?.trim() || '',
      status: formData.status || 'Applied',
      notes: formData.notes?.trim() || '',
    };

    const { data, error } = await supabase
      .from('applications')
      .insert([newRecord])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async updateApplication(id, formData) {
    const updateData = {
      company: formData.company.trim(),
      role: formData.role.trim(),
      date: formData.date,
      location: formData.location?.trim(),
      link: formData.link?.trim(),
      status: formData.status,
      notes: formData.notes?.trim(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('applications')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async updateStatus(id, newStatus) {
    const { data, error } = await supabase
      .from('applications')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async deleteApplication(id) {
    const { error } = await supabase.from('applications').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return true;
  },

  // PROFILE METHODS
  async getProfile() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return null;

    // 1. Fetch Profile Row
    const { data: profileData, error: profileErr } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .maybeSingle();

    if (profileErr) console.error('Profile fetch error:', profileErr);

    // 2. Fetch Resumes
    const { data: resumes } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    // 3. Fetch Internships
    const { data: internships } = await supabase
      .from('internships')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    // 4. Fetch Certifications
    const { data: certifications } = await supabase
      .from('certifications')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (!profileData) {
      // Upsert a default profile row for new user
      const defaultProfile = {
        id: session.user.id,
        full_name: session.user.user_metadata?.full_name || 'Student User',
        university_email: session.user.email,
        personal_email: session.user.email,
      };
      await supabase.from('profiles').insert([defaultProfile]);
      return {
        fullName: defaultProfile.full_name,
        universityEmail: defaultProfile.university_email,
        personalEmail: defaultProfile.personal_email,
        phone: '',
        rollNumber: '',
        course: 'B.E./B.Tech',
        currentYear: 'Year 3 (Semester 5)',
        batch: '2028 Batch',
        branch: 'Computer Engineering',
        cgpa: '0.00',
        gender: 'Male',
        category: 'General (GEN)',
        homeCity: '',
        state: '',
        activeBacklogs: 0,
        historyBacklogs: 0,
        openToPlacement: true,
        openToInternship: true,
        linkedin: '',
        github: '',
        portfolio: '',
        leetcode: '',
        codechef: '',
        codeforces: '',
        skills: ['C++', 'Python', 'JavaScript', 'React', 'Tailwind CSS'],
        class10: { percentage: '', board: '', year: '' },
        class12: { percentage: '', board: '', year: '' },
        resumes: resumes || [],
        internships: internships || [],
        certifications: certifications || [],
      };
    }

    return {
      fullName: profileData.full_name || '',
      universityEmail: profileData.university_email || '',
      personalEmail: profileData.personal_email || '',
      phone: profileData.phone || '',
      rollNumber: profileData.roll_number || '',
      course: profileData.course || 'B.E./B.Tech',
      currentYear: profileData.current_year || 'Year 3 (Semester 5)',
      batch: profileData.batch || '2028 Batch',
      branch: profileData.branch || 'Computer Engineering',
      cgpa: profileData.cgpa || '0.00',
      gender: profileData.gender || 'Male',
      category: profileData.category || 'General (GEN)',
      homeCity: profileData.home_city || '',
      state: profileData.state || '',
      activeBacklogs: profileData.active_backlogs || 0,
      historyBacklogs: profileData.history_backlogs || 0,
      openToPlacement: profileData.open_to_placement ?? true,
      openToInternship: profileData.open_to_internship ?? true,
      linkedin: profileData.linkedin || '',
      github: profileData.github || '',
      portfolio: profileData.portfolio || '',
      leetcode: profileData.leetcode || '',
      codechef: profileData.codechef || '',
      codeforces: profileData.codeforces || '',
      skills: profileData.skills || [],
      class10: {
        percentage: profileData.class10_percentage || '',
        board: profileData.class10_board || '',
        year: profileData.class10_year || '',
      },
      class12: {
        percentage: profileData.class12_percentage || '',
        board: profileData.class12_board || '',
        year: profileData.class12_year || '',
      },
      resumes: resumes || [],
      internships: internships || [],
      certifications: certifications || [],
    };
  },

  async updateProfile(p) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error('Not authenticated');

    const updateRow = {
      full_name: p.fullName,
      university_email: p.universityEmail,
      personal_email: p.personalEmail,
      phone: p.phone,
      roll_number: p.rollNumber,
      course: p.course,
      current_year: p.currentYear,
      batch: p.batch,
      branch: p.branch,
      cgpa: p.cgpa,
      gender: p.gender,
      category: p.category,
      home_city: p.homeCity,
      state: p.state,
      active_backlogs: p.activeBacklogs,
      history_backlogs: p.historyBacklogs,
      open_to_placement: p.openToPlacement,
      open_to_internship: p.openToInternship,
      linkedin: p.linkedin,
      github: p.github,
      portfolio: p.portfolio,
      leetcode: p.leetcode,
      codechef: p.codechef,
      codeforces: p.codeforces,
      skills: p.skills,
      class10_percentage: p.class10?.percentage,
      class10_board: p.class10?.board,
      class10_year: p.class10?.year,
      class12_percentage: p.class12?.percentage,
      class12_board: p.class12?.board,
      class12_year: p.class12?.year,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from('profiles')
      .upsert({ id: session.user.id, ...updateRow });

    if (error) throw new Error(error.message);
    return p;
  },

  // RESUMES
  async addResume(fileOrName, fileUrl = '') {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error('Not authenticated');

    let fileName = typeof fileOrName === 'string' ? fileOrName : fileOrName.name;
    let uploadedUrl = fileUrl;

    // If a File object was passed, try uploading to Supabase Storage bucket "resumes"
    if (typeof fileOrName === 'object' && fileOrName instanceof File) {
      try {
        const fileExt = fileName.split('.').pop();
        const filePath = `${session.user.id}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { data: uploadData, error: uploadErr } = await supabase.storage
          .from('resumes')
          .upload(filePath, fileOrName);

        if (!uploadErr && uploadData) {
          const { data: publicUrlData } = supabase.storage
            .from('resumes')
            .getPublicUrl(filePath);
          uploadedUrl = publicUrlData?.publicUrl || '';
        } else {
          console.warn('Supabase storage upload note (bucket may need creation):', uploadErr?.message);
        }
      } catch (err) {
        console.warn('Storage upload error fallback:', err);
      }
    }

    const { data, error } = await supabase
      .from('resumes')
      .insert([{ user_id: session.user.id, name: fileName, file_url: uploadedUrl, is_primary: false }])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async deleteResume(id) {
    const { error } = await supabase.from('resumes').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  async setPrimaryResume(id) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;

    await supabase.from('resumes').update({ is_primary: false }).eq('user_id', session.user.id);
    await supabase.from('resumes').update({ is_primary: true }).eq('id', id);
  },

  // INTERNSHIPS
  async addInternship(item) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('internships')
      .insert([{ user_id: session.user.id, ...item }])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async deleteInternship(id) {
    const { error } = await supabase.from('internships').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  // CERTIFICATIONS
  async addCertification(item) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('certifications')
      .insert([{ user_id: session.user.id, ...item }])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async deleteCertification(id) {
    const { error } = await supabase.from('certifications').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
