import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from '../hooks/use-toast';
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  PieChart,
  TrendingUp,
  TrendingDown,
  Target
} from 'lucide-react';
import { mockCategories, getCategorySpending } from '../mock';

const CategoryManager = () => {
  const [categories, setCategories] = useState(mockCategories);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'expense',
    color: '#4ECDC4',
    budget: ''
  });

  const categorySpending = getCategorySpending();

  const colorOptions = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#F9CA24', '#F0932B',
    '#6C5CE7', '#00B894', '#00CEC9', '#55A3FF', '#FD79A8'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Category name is required",
        variant: "destructive"
      });
      return;
    }

    const budgetValue = formData.budget ? parseFloat(formData.budget) : 0;

    if (editingCategory) {
      // Update existing category
      setCategories(prev => prev.map(cat => 
        cat.id === editingCategory.id 
          ? { ...cat, ...formData, budget: budgetValue }
          : cat
      ));
      toast({
        title: "Category Updated!",
        description: `${formData.name} has been updated successfully.`,
      });
    } else {
      // Add new category
      const newCategory = {
        id: Date.now().toString(),
        ...formData,
        budget: budgetValue,
        icon: formData.type === 'income' ? '💰' : '📦'
      };
      setCategories(prev => [...prev, newCategory]);
      toast({
        title: "Category Added!",
        description: `${formData.name} has been created successfully.`,
      });
    }

    // Reset form
    setFormData({ name: '', type: 'expense', color: '#4ECDC4', budget: '' });
    setEditingCategory(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      type: category.type,
      color: category.color,
      budget: category.budget.toString()
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (categoryId) => {
    setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    toast({
      title: "Category Deleted",
      description: "Category has been removed successfully.",
      variant: "destructive"
    });
  };

  const expenseCategories = categories.filter(cat => cat.type === 'expense');
  const incomeCategories = categories.filter(cat => cat.type === 'income');

  const getCategoryStats = (category) => {
    const spent = categorySpending[category.name] || 0;
    const percentage = category.budget > 0 ? (spent / category.budget) * 100 : 0;
    const isOverBudget = percentage > 100;
    const remaining = Math.max(category.budget - spent, 0);
    
    return { spent, percentage: Math.min(percentage, 100), isOverBudget, remaining };
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Categories & Budgets</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your spending categories and set budgets</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white transition-all duration-200 hover:scale-105"
              onClick={() => {
                setEditingCategory(null);
                setFormData({ name: '', type: 'expense', color: '#4ECDC4', budget: '' });
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Groceries, Salary"
                />
              </div>

              <div className="space-y-3">
                <Label>Type</Label>
                <RadioGroup 
                  value={formData.type} 
                  onValueChange={(value) => setFormData({...formData, type: value})}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="expense" id="expense-type" />
                    <label htmlFor="expense-type" className="flex items-center gap-1">
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      Expense
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="income" id="income-type" />
                    <label htmlFor="income-type" className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      Income
                    </label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        formData.color === color ? 'border-slate-800 scale-110' : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setFormData({...formData, color})}
                    />
                  ))}
                </div>
              </div>

              {formData.type === 'expense' && (
                <div className="space-y-2">
                  <Label htmlFor="budget">Monthly Budget</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />
                </div>
              )}

              <Button type="submit" className="w-full">
                {editingCategory ? 'Update Category' : 'Add Category'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Expense Categories */}
      <Card className="dark:bg-slate-800 dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-red-600" />
            Expense Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {expenseCategories.map((category) => {
              const stats = getCategoryStats(category);
              return (
                <div key={category.id} className="flex items-center justify-between p-4 rounded-lg border bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors dark:border-slate-600">
                  <div className="flex items-center gap-4 flex-1">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: category.color }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{category.name}</h3>
                        {stats.isOverBudget && (
                          <Badge variant="destructive" className="text-xs">Over Budget</Badge>
                        )}
                      </div>
                      {category.budget > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                            <span>${stats.spent.toFixed(0)} spent</span>
                            <span>${category.budget} budget</span>
                          </div>
                          <Progress value={stats.percentage} className="h-2" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(category)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(category.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Income Categories */}
      <Card className="dark:bg-slate-800 dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Income Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {incomeCategories.map((category) => (
              <div key={category.id} className="flex items-center justify-between p-4 rounded-lg border bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors dark:border-slate-600">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: category.color }}
                  />
                  <h3 className="font-medium">{category.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(category)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(category.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CategoryManager;