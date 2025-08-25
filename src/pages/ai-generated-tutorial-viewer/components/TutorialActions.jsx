import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TutorialActions = ({ 
  tutorial,
  isBookmarked = false,
  onBookmark,
  onShare,
  onRate,
  userRating = 0
}) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [tempRating, setTempRating] = useState(userRating);
  const [bookmarkNote, setBookmarkNote] = useState('');
  const [showBookmarkModal, setShowBookmarkModal] = useState(false);

  const handleBookmark = () => {
    if (isBookmarked) {
      onBookmark?.(false);
    } else {
      setShowBookmarkModal(true);
    }
  };

  const handleBookmarkSave = () => {
    onBookmark?.(true, bookmarkNote);
    setShowBookmarkModal(false);
    setBookmarkNote('');
  };

  const handleShare = (platform) => {
    onShare?.(platform);
    setShowShareMenu(false);
  };

  const handleRatingSubmit = () => {
    onRate?.(tempRating);
    setShowRatingModal(false);
  };

  const shareOptions = [
    { platform: 'copy', label: 'Copy Link', icon: 'Link' },
    { platform: 'twitter', label: 'Twitter', icon: 'Twitter' },
    { platform: 'facebook', label: 'Facebook', icon: 'Facebook' },
    { platform: 'linkedin', label: 'LinkedIn', icon: 'Linkedin' },
    { platform: 'whatsapp', label: 'WhatsApp', icon: 'MessageCircle' },
  ];

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
        <div className="flex items-center space-x-4">
          {/* Bookmark */}
          <Button
            variant={isBookmarked ? "default" : "outline"}
            size="sm"
            onClick={handleBookmark}
            iconName={isBookmarked ? "BookmarkCheck" : "Bookmark"}
            iconPosition="left"
          >
            {isBookmarked ? "Saved" : "Save"}
          </Button>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5]?.map((star) => (
                <button
                  key={star}
                  onClick={() => setShowRatingModal(true)}
                  className="focus-ring rounded"
                >
                  <Icon
                    name="Star"
                    size={16}
                    className={`transition-colors ${
                      star <= userRating
                        ? 'text-warning fill-current' :'text-muted-foreground hover:text-warning'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {tutorial?.averageRating} ({tutorial?.totalRatings})
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Share */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowShareMenu(!showShareMenu)}
              iconName="Share"
              iconPosition="left"
            >
              Share
            </Button>

            {showShareMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowShareMenu(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-50 py-2">
                  {shareOptions?.map((option) => (
                    <button
                      key={option?.platform}
                      onClick={() => handleShare(option?.platform)}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name={option?.icon} size={16} />
                      <span>{option?.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* More Actions */}
          <Button variant="ghost" size="icon">
            <Icon name="MoreVertical" size={16} />
          </Button>
        </div>
      </div>
      {/* Bookmark Modal */}
      {showBookmarkModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Save Tutorial</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBookmarkModal(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Add a personal note (optional)
                </label>
                <textarea
                  value={bookmarkNote}
                  onChange={(e) => setBookmarkNote(e?.target?.value)}
                  placeholder="Why are you saving this tutorial?"
                  className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  rows={3}
                />
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowBookmarkModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleBookmarkSave} className="flex-1">
                  Save Tutorial
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Rate Tutorial</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowRatingModal(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  How would you rate this tutorial?
                </p>
                
                <div className="flex items-center justify-center space-x-2 mb-4">
                  {[1, 2, 3, 4, 5]?.map((star) => (
                    <button
                      key={star}
                      onClick={() => setTempRating(star)}
                      className="focus-ring rounded p-1"
                    >
                      <Icon
                        name="Star"
                        size={24}
                        className={`transition-colors ${
                          star <= tempRating
                            ? 'text-warning fill-current' :'text-muted-foreground hover:text-warning'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground">
                  {tempRating === 0 && "Select a rating"}
                  {tempRating === 1 && "Poor"}
                  {tempRating === 2 && "Fair"}
                  {tempRating === 3 && "Good"}
                  {tempRating === 4 && "Very Good"}
                  {tempRating === 5 && "Excellent"}
                </p>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowRatingModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleRatingSubmit} 
                  className="flex-1"
                  disabled={tempRating === 0}
                >
                  Submit Rating
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TutorialActions;