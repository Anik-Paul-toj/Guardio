// Cloudinary Configuration
// Replace these with your actual Cloudinary credentials

export const CLOUDINARY_CONFIG = {
    cloudName: 'dapalnm6r',
    apiKey: '463174385936929',        // safe but not required for unsigned
    apiSecret: 'your-api-secret',     // leave as-is; DO NOT use on client
    uploadPreset: 'guardio',
  }; // Create an unsigned preset in Cloudinary


// For demo purposes, you can use these public credentials:
// Note: For production, always use your own Cloudinary account
export const DEMO_CLOUDINARY_CONFIG = {
  cloudName: 'demo',
  uploadPreset: 'ml_default', // Default preset for demo purposes
};

// Select runtime config: prefer real creds if present, otherwise use demo
const activeCloudName = CLOUDINARY_CONFIG.cloudName !== 'your-cloud-name'
  ? CLOUDINARY_CONFIG.cloudName
  : DEMO_CLOUDINARY_CONFIG.cloudName;

const activeUploadPreset = CLOUDINARY_CONFIG.cloudName !== 'your-cloud-name'
  ? CLOUDINARY_CONFIG.uploadPreset
  : DEMO_CLOUDINARY_CONFIG.uploadPreset;

// Upload function using fetch API (works without SDK for simple uploads)
export const uploadToCloudinary = async (imageUri: string, options = {}) => {
  try {
    console.log('Starting Cloudinary upload...');
    
    // Create form data
    const formData = new FormData();
    
    // Add the image file
    formData.append('file', {
      uri: imageUri,
      type: 'image/jpeg',
      name: `guardio-${Date.now()}.jpg`,
    } as any);
    
    // Add upload preset (required for unsigned uploads)
    formData.append('upload_preset', activeUploadPreset);
    
    // Add additional options
    if (options) {
      Object.entries(options).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string);
        }
      });
    }
    
    // Upload to Cloudinary
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${activeCloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
        // Note: Do NOT set Content-Type manually in React Native for multipart/form-data
      }
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Cloudinary upload failed:', errorText);
      throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
    }
    
    const result = await response.json();
    console.log('Cloudinary upload successful:', result.secure_url);
    
    return {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      width: result.width,
      height: result.height,
      bytes: result.bytes,
    };
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    throw error;
  }
};

// Alternative upload function with transformation options
export const uploadImageWithTransformations = async (
  imageUri: string, 
  options: any = {}
) => {
  // Unsigned uploads cannot accept the `transformation` parameter.
  // Configure transformations inside your Cloudinary unsigned upload preset instead.
  const { folder, public_id, transformation: _ignoredTransformation, ...rest } = options || {};
  const uploadOptions: Record<string, any> = {
    folder: folder ?? 'guardio/profile-photos',
    ...rest,
  };
  if (public_id) uploadOptions.public_id = public_id;

  return uploadToCloudinary(imageUri, uploadOptions);
};
