import React, { useState, useRef, useEffect } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { saveFileToDB, loadFileFromDB, deleteFileFromDB } from '../lib/storageHelper';
import { useAuth } from '../AuthContext';

const saveToDB = async (key: string, dataUrl: string) => {
  await saveFileToDB('portfolio', 'img_' + key, dataUrl);
};
const loadFromDB = async (key: string): Promise<string | null> => {
  return await loadFileFromDB('portfolio', 'img_' + key);
};
const removeFromDB = async (key: string) => {
  await deleteFileFromDB('portfolio', 'img_' + key);
};
type EditableImageProps = React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement> & {
  uniqueId: string;
  wrapperClassName?: string;
  imageClassName?: string;
};

export default function EditableImage({ uniqueId, src, className, wrapperClassName, imageClassName, alt, ...props }: EditableImageProps) {
  const { editMode } = useAuth();
  const [imageSrc, setImageSrc] = useState(src);
  const [hasCustomImage, setHasCustomImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadFromDB(`editable-image-${uniqueId}`).then(savedImage => {
      if (savedImage) {
        setImageSrc(savedImage);
        setHasCustomImage(true);
      } else {
        setImageSrc(src);
        setHasCustomImage(false);
      }
    });
  }, [uniqueId, src]);

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image must be under 5MB to sync globally.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImageSrc(result);
        setHasCustomImage(true);
        saveToDB(`editable-image-${uniqueId}`, result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeFromDB(`editable-image-${uniqueId}`);
    setImageSrc(src);
    setHasCustomImage(false);
  };

  return (
    <>
      <div className={`relative ${editMode ? 'group cursor-pointer' : ''} overflow-hidden ${wrapperClassName || ''} ${className || ''}`} onClick={(e) => { if (editMode) handleImageClick(e); }}>
        <img src={imageSrc} className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageClassName || ''}`} alt={alt} {...props} />
        
        {editMode && (
    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity duration-300">
          <Camera className="text-white h-8 w-8 mb-2" />
          <span className="text-white text-sm font-semibold text-center px-2">Click to change</span>
          
          {hasCustomImage && (
            <button 
              onClick={handleDelete}
              className="mt-4 p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-full transition-colors flex items-center gap-2"
              title="Delete custom image"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-xs font-semibold pr-2">Remove</span>
            </button>
          )}
          </div>
  )}
</div>
<input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
      />
    </>
  );
}