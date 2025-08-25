import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewSection = ({ reviews = [], onAddReview }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    comment: '',
    helpful: true
  });
  const [sortBy, setSortBy] = useState('newest');

  const handleSubmitReview = () => {
    if (newReview?.rating > 0 && newReview?.comment?.trim()) {
      onAddReview?.(newReview);
      setNewReview({ rating: 0, title: '', comment: '', helpful: true });
      setShowReviewForm(false);
    }
  };

  const sortedReviews = [...reviews]?.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date);
      case 'oldest':
        return new Date(a.date) - new Date(b.date);
      case 'highest':
        return b?.rating - a?.rating;
      case 'lowest':
        return a?.rating - b?.rating;
      case 'helpful':
        return b?.helpfulCount - a?.helpfulCount;
      default:
        return 0;
    }
  });

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating, size = 16) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5]?.map((star) => (
          <Icon
            key={star}
            name="Star"
            size={size}
            className={`${
              star <= rating
                ? 'text-warning fill-current' :'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Reviews ({reviews?.length})
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowReviewForm(!showReviewForm)}
          iconName="Plus"
          iconPosition="left"
        >
          Write Review
        </Button>
      </div>
      {/* Review Form */}
      {showReviewForm && (
        <div className="border border-border rounded-lg p-4 bg-card">
          <h4 className="font-medium text-foreground mb-4">Write a Review</h4>
          
          <div className="space-y-4">
            {/* Rating */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Rating *
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5]?.map((star) => (
                  <button
                    key={star}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    className="focus-ring rounded"
                  >
                    <Icon
                      name="Star"
                      size={20}
                      className={`transition-colors ${
                        star <= newReview?.rating
                          ? 'text-warning fill-current' :'text-muted-foreground hover:text-warning'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-sm text-muted-foreground ml-2">
                  {newReview?.rating > 0 && `${newReview?.rating} star${newReview?.rating > 1 ? 's' : ''}`}
                </span>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Review Title
              </label>
              <input
                type="text"
                value={newReview?.title}
                onChange={(e) => setNewReview({ ...newReview, title: e?.target?.value })}
                placeholder="Summarize your experience"
                className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>

            {/* Comment */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Your Review *
              </label>
              <textarea
                value={newReview?.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e?.target?.value })}
                placeholder="Share your thoughts about this tutorial..."
                className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowReviewForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitReview}
                className="flex-1"
                disabled={newReview?.rating === 0 || !newReview?.comment?.trim()}
              >
                Submit Review
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Sort Options */}
      {reviews?.length > 0 && (
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="text-sm border border-border rounded-md px-3 py-1 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
            <option value="helpful">Most Helpful</option>
          </select>
        </div>
      )}
      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No reviews yet</p>
            <p className="text-sm text-muted-foreground">Be the first to share your experience!</p>
          </div>
        ) : (
          sortedReviews?.map((review, index) => (
            <div key={index} className="border border-border rounded-lg p-4 bg-card">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={review?.avatar}
                    alt={review?.userName}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h5 className="font-medium text-foreground">{review?.userName}</h5>
                      <div className="flex items-center space-x-2">
                        {renderStars(review?.rating, 14)}
                        <span className="text-xs text-muted-foreground">
                          {formatDate(review?.date)}
                        </span>
                      </div>
                    </div>
                    
                    {review?.verified && (
                      <div className="flex items-center space-x-1 text-success">
                        <Icon name="CheckCircle" size={14} />
                        <span className="text-xs">Verified</span>
                      </div>
                    )}
                  </div>

                  {review?.title && (
                    <h6 className="font-medium text-foreground mb-2">{review?.title}</h6>
                  )}

                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {review?.comment}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-smooth">
                        <Icon name="ThumbsUp" size={14} />
                        <span className="text-xs">Helpful ({review?.helpfulCount})</span>
                      </button>
                      
                      <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-smooth">
                        <Icon name="MessageSquare" size={14} />
                        <span className="text-xs">Reply</span>
                      </button>
                    </div>

                    <button className="text-muted-foreground hover:text-foreground transition-smooth">
                      <Icon name="MoreHorizontal" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;