import React, { useState } from 'react';
import { useContent } from '../ContentContext';
import { saveFileToDB } from '../lib/storageHelper';
import { Save, Upload, Plus, Trash2 } from 'lucide-react';

export default function AdminForm() {
  const { data, updateContent } = useContent();
  const [activeTab, setActiveTab] = useState('personalInfo');
  const [formData, setFormData] = useState(JSON.parse(JSON.stringify(data)));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateContent(formData);
      alert('Content saved successfully!');
    } catch (err) {
      alert('Error saving content');
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, path: (string | number)[]) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_SIZE = 800;
        
        if (width > height) {
          if (width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        
        let current: any = formData;
        for (let i = 0; i < path.length - 1; i++) {
          current = current[path[i]];
        }
        current[path[path.length - 1]] = dataUrl;
        setFormData({ ...formData });
        
        try {
           await updateContent(formData);
        } catch(err) {
           alert("Content too large for database! Try a smaller image.");
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (e: any, path: (string | number)[]) => {
    let current: any = formData;
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    current[path[path.length - 1]] = e.target.value;
    setFormData({ ...formData });
  };

  const tabs = [
    { id: 'personalInfo', label: 'Personal Info' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'mediaGallery', label: 'Media Gallery' }
  ];

  return (
    <div className="flex h-[80vh] overflow-hidden text-left bg-slate-900 rounded-xl border border-slate-700">
      {/* Sidebar */}
      <div className="w-64 border-r border-slate-700 bg-slate-950 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold text-white mb-6">Dashboard</h2>
        <nav className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-bento-accent text-slate-900 font-bold' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar relative">
        <div className="absolute top-6 right-6">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold transition-colors disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>

        <h3 className="text-2xl font-bold text-white mb-6 capitalize">{activeTab.replace(/([A-Z])/g, ' $1').trim()}</h3>

        {activeTab === 'personalInfo' && (
          <div className="space-y-4 max-w-2xl">
            {Object.keys(formData.personalInfo).map(key => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-300 mb-1 capitalize">{key}</label>
                {key === 'aboutMe' ? (
                  <textarea
                    value={formData.personalInfo[key]}
                    onChange={(e) => handleChange(e, ['personalInfo', key])}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white h-32"
                  />
                ) : (
                  <input
                    type="text"
                    value={formData.personalInfo[key]}
                    onChange={(e) => handleChange(e, ['personalInfo', key])}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'experiences' && (
          <div className="space-y-8">
            {formData.experiences.map((exp: any, idx: number) => (
              <div key={exp.id} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Role</label>
                    <input type="text" value={exp.role} onChange={(e) => handleChange(e, ['experiences', idx, 'role'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Organization</label>
                    <input type="text" value={exp.organization} onChange={(e) => handleChange(e, ['experiences', idx, 'organization'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-1">Responsibilities (one per line)</label>
                    <textarea 
                      value={exp.responsibilities.join('\n')} 
                      onChange={(e) => {
                        const newResp = e.target.value.split('\n');
                        const current = [...formData.experiences];
                        current[idx].responsibilities = newResp;
                        setFormData({ ...formData, experiences: current });
                      }}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white h-32" 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-8">
            {formData.projects.map((proj: any, idx: number) => (
              <div key={proj.id} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                    <input type="text" value={proj.title} onChange={(e) => handleChange(e, ['projects', idx, 'title'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                    <input type="text" value={proj.description} onChange={(e) => handleChange(e, ['projects', idx, 'description'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}


        {activeTab === 'education' && (
          <div className="space-y-8">
            {formData.education && formData.education.map((edu: any, idx: number) => (
              <div key={idx} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Degree</label>
                    <input type="text" value={edu.degree || ''} onChange={(e) => handleChange(e, ['education', idx, 'degree'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Institution</label>
                    <input type="text" value={edu.institution || ''} onChange={(e) => handleChange(e, ['education', idx, 'institution'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'certifications' && (
          <div className="space-y-8">
            {formData.certifications && formData.certifications.map((cert: any, idx: number) => (
              <div key={idx} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                    <input type="text" value={cert.name || ''} onChange={(e) => handleChange(e, ['certifications', idx, 'name'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'mediaGallery' && (
          <div className="space-y-8">
            {formData.mediaGallery && formData.mediaGallery.map((media: any, idx: number) => (
              <div key={idx} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                    <input type="text" value={media.title || ''} onChange={(e) => handleChange(e, ['mediaGallery', idx, 'title'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Caption</label>
                    <input type="text" value={media.caption || ''} onChange={(e) => handleChange(e, ['mediaGallery', idx, 'caption'])} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Image Upload</label>
                    <div className="flex items-center gap-4">
                      {media.imagePath && (
                        <img src={media.imagePath} alt="Preview" className="w-24 h-24 object-cover rounded-lg border border-slate-700" />
                      )}
                      <label className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg cursor-pointer transition-colors text-white text-sm font-semibold">
                        <Upload className="w-4 h-4" />
                        Upload New Image
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, ['mediaGallery', idx, 'imagePath'])} />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
