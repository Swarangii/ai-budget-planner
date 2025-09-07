import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { toast } from '../hooks/use-toast';
import { format } from 'date-fns';
import { 
  PlusCircle, 
  DollarSign, 
  Calendar as CalendarIcon,
  Save,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { mockCategories } from '../mock';

const TransactionForm = () => {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    date: new Date()
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.category || !formData.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Mock save transaction
    console.log('Saving transaction:', formData);
    
    toast({
      title: "Transaction Added!",
      description: `${formData.type === 'income' ? 'Income' : 'Expense'} of $${formData.amount} has been saved.`,
    });

    // Reset form
    setFormData({
      type: 'expense',
      amount: '',
      category: '',
      description: '',
      date: new Date()
    });
  };

  const filteredCategories = mockCategories.filter(cat => cat.type === formData.type);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Add Transaction</h1>
        <p className="text-slate-600 dark:text-slate-400">Record your income or expense</p>
      </div>

      <Card className="shadow-lg border-0 dark:bg-slate-800 dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-white">
            <PlusCircle className="w-6 h-6 text-blue-600" />
            New Transaction
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Transaction Type */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Transaction Type</Label>
              <RadioGroup 
                value={formData.type} 
                onValueChange={(value) => setFormData({...formData, type: value, category: ''})}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-3 bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors cursor-pointer flex-1">
                  <RadioGroupItem value="expense" id="expense" className="border-red-400 dark:border-red-600 text-red-600 dark:text-red-400" />
                  <label htmlFor="expense" className="flex items-center gap-2 cursor-pointer flex-1">
                    <ArrowDownRight className="w-5 h-5 text-red-600 dark:text-red-400" />
                    <span className="font-medium text-red-700 dark:text-red-300">Expense</span>
                  </label>
                </div>
                <div className="flex items-center space-x-3 bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer flex-1">
                  <RadioGroupItem value="income" id="income" className="border-emerald-400 dark:border-emerald-600 text-emerald-600 dark:text-emerald-400" />
                  <label htmlFor="income" className="flex items-center gap-2 cursor-pointer flex-1">
                    <ArrowUpRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-medium text-emerald-700 dark:text-emerald-300">Income</span>
                  </label>
                </div>
              </RadioGroup>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-base font-medium">Amount *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="pl-10 h-12 text-lg"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {filteredCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: category.color }} 
                        />
                        <span>{category.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-medium">Description *</Label>
              <Textarea
                id="description"
                placeholder="What was this transaction for?"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="min-h-[100px]"
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Date</Label>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => {
                      setFormData({...formData, date: date || new Date()});
                      setIsCalendarOpen(false);
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 hover:scale-105"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Transaction
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Quick Add Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Add</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Coffee', 'Lunch', 'Gas', 'Groceries'].map((item) => (
              <Button
                key={item}
                variant="outline"
                className="h-12 hover:bg-slate-50 transition-colors"
                onClick={() => setFormData({
                  ...formData,
                  type: 'expense',
                  description: item,
                  category: item === 'Coffee' || item === 'Lunch' ? '1' : item === 'Gas' ? '2' : '1'
                })}
              >
                {item}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TransactionForm;